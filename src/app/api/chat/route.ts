// GS AI — Pure Independent Chat API (No External AI Dependencies)
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import prisma from '@/lib/prisma';
import { processMessage } from '@/lib/ai/engine';
import { buildUpgradeResponse, canUseGsModel, isPremiumGsModel, normalizeGsModel } from '@/lib/ai/gs-policy';

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        const body = await req.json();
        const { message, conversationId, fileContent, fileName, model } = body;
        const selectedModel = normalizeGsModel(model);

        if (!message || typeof message !== 'string') {
            return NextResponse.json({
                response: 'Please type a message so I can help you.',
                conversationId: conversationId || `conv_${Date.now()}`,
            });
        }

        let userPlan = 'FREE';
        let userRole = (session?.user as any)?.role || 'MEMBER';
        if (session?.user && isPremiumGsModel(selectedModel)) {
            try {
                const user = await prisma.user.findUnique({
                    where: { id: (session.user as any).id },
                    select: { role: true, aiPlan: true, aiPlanStatus: true, aiPlanExpiresAt: true },
                });
                userRole = user?.role || userRole;
                const planActive = !user?.aiPlanExpiresAt || user.aiPlanExpiresAt > new Date();
                userPlan = user?.aiPlanStatus === 'ACTIVE' && planActive ? (user.aiPlan || 'FREE') : 'FREE';
            } catch {
                userPlan = 'FREE';
            }
        }

        if (!canUseGsModel(selectedModel, userPlan, userRole)) {
            return NextResponse.json({
                response: buildUpgradeResponse(selectedModel),
                conversationId: conversationId || `conv_${Date.now()}`,
                metadata: {
                    intent: 'subscription_info',
                    confidence: 1,
                    processingTimeMs: 0,
                    upgradeRequired: true,
                    model: selectedModel,
                },
            });
        }

        // Build full message with file content for analysis
        let fullMessage = message.trim();
        if (fileContent && fileName) {
            fullMessage = `[Document: ${fileName}]\n${fileContent}\n\nUser question: ${message.trim()}`;
        }

        // Get conversation history from DB
        let dbConversationId = conversationId;

        if (session?.user && conversationId) {
            try {
                await prisma.conversation.findUnique({ where: { id: conversationId } });
            } catch (e) { /* ignore */ }
        }

        // Create new conversation in DB if authenticated and no existing conversation
        if (session?.user && !dbConversationId) {
            try {
                const title = message.substring(0, 50) + (message.length > 50 ? '...' : '');
                const conv = await prisma.conversation.create({
                    data: { userId: (session.user as any).id, title }
                });
                dbConversationId = conv.id;
            } catch (e) { /* ignore */ }
        }

        let history: { role: 'user' | 'assistant'; content: string }[] = [];
        if (session?.user && dbConversationId) {
            try {
                const recent = await prisma.message.findMany({
                    where: { conversationId: dbConversationId },
                    orderBy: { timestamp: 'desc' },
                    take: 12,
                    select: { role: true, content: true },
                });
                history = recent
                    .reverse()
                    .filter(m => m.role === 'user' || m.role === 'assistant')
                    .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }));
            } catch { /* history is optional */ }
        }

        // Process through GS AI independent engine
        const result = processMessage(fullMessage, dbConversationId || undefined, {
            model: selectedModel,
            userName: session?.user?.name || undefined,
            fileName,
            history,
        });

        // Save messages to database
        if (session?.user && dbConversationId) {
            try {
                await prisma.message.createMany({
                    data: [
                        { conversationId: dbConversationId, userId: (session.user as any).id, role: 'user', content: message },
                        { conversationId: dbConversationId, role: 'assistant', content: result.response },
                    ]
                });
                await prisma.conversation.update({
                    where: { id: dbConversationId },
                    data: { updatedAt: new Date() }
                });
            } catch (e) { /* ignore DB errors */ }
        }

        return NextResponse.json({
            response: result.response,
            conversationId: dbConversationId || `conv_${Date.now()}`,
            metadata: {
                intent: result.intent,
                confidence: result.confidence,
                processingTimeMs: result.processingTimeMs,
                model: selectedModel,
            },
        });
    } catch (error) {
        console.error('Chat API Error:', error);
        // Always return a helpful response, never a generic error
        return NextResponse.json({
            response: 'I encountered a brief issue processing your request. Please try again. If you need immediate assistance, contact Admin Mary G on WhatsApp: +254 738 871 048 or Telegram: @GSADMINMARYGAGENCY',
            conversationId: `conv_${Date.now()}`,
        });
    }
}

export async function GET() {
    return NextResponse.json({
        name: 'GS AI',
        version: '23.1.0',
        engine: 'GS AI Independent Brain',
        capabilities: [
            'Natural language understanding',
            'Intent classification (40+ categories)',
            'Entity extraction',
            'Document analysis',
            'Knowledge retrieval (TF-IDF)',
            'Conversation memory',
            'Trust-first recommendations',
        ],
    });
}
