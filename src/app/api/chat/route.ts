// GS AI — Pure Independent Chat API (No External AI Dependencies)
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import prisma from '@/lib/prisma';
import { processMessage } from '@/lib/ai/engine';
import { buildDailyLimitResponse, buildUpgradeResponse, canUseGsModel, getModelDailyLimit, isPremiumGsModel, normalizeGsModel } from '@/lib/ai/gs-policy';
import { analyzeMessage, calculateTrustScore } from '@/lib/ai/trust-scoring';
import { getUserMemories } from '@/lib/ai/memory-system';
import { searchKnowledge } from '@/lib/ai/knowledge-base';

function isSameDay(a?: Date | null, b: Date = new Date()) {
    if (!a) return false;
    return a.getUTCFullYear() === b.getUTCFullYear() && a.getUTCMonth() === b.getUTCMonth() && a.getUTCDate() === b.getUTCDate();
}

function extractMemoryFacts(message: string) {
    const lower = message.toLowerCase();
    const facts: { key: string; value: string }[] = [];
    const lookingFor = lower.match(/(?:looking for|want|need|find me|connect me with)\s+(?:a\s+)?(sugar mummy|sugar daddy|mistress|toyboy|sugar guy|sugarguy)/i);
    if (lookingFor?.[1]) facts.push({ key: 'looking_for', value: lookingFor[1].toLowerCase() });
    const country = lower.match(/\b(kenya|uganda|tanzania|rwanda|nigeria|ghana|south africa|united kingdom|uk|usa|united states|dubai|uae)\b/i);
    if (country?.[1]) facts.push({ key: 'country_interest', value: country[1] });
    const mood = lower.match(/\b(worried|confused|lonely|scared|excited|urgent|unsure)\b/i);
    if (mood?.[1]) facts.push({ key: 'recent_mood', value: mood[1] });
    return facts;
}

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
        let trustScore: number | undefined;
        let userMemories: { key: string; value: string }[] = [];

        const safety = await analyzeMessage(message);
        if (!safety.safe) {
            return NextResponse.json({
                response: `I want to keep this safe and respectful. Your message triggered a safety check: ${safety.reason}. If you are dealing with payment, verification, or suspicious behavior, use Admin Mary G support instead of sending money or private details to strangers.`,
                conversationId: conversationId || `conv_${Date.now()}`,
                metadata: { intent: 'safety_question', confidence: 1, processingTimeMs: 0, model: selectedModel },
            });
        }

        if (session?.user) {
            try {
                const user = await prisma.user.findUnique({
                    where: { id: (session.user as any).id },
                    select: { role: true, aiPlan: true, aiPlanStatus: true, aiPlanExpiresAt: true, aiUsedToday: true, aiLastUsageReset: true },
                });
                userRole = user?.role || userRole;
                const planActive = !user?.aiPlanExpiresAt || user.aiPlanExpiresAt > new Date();
                userPlan = user?.aiPlanStatus === 'ACTIVE' && planActive ? (user.aiPlan || 'FREE') : 'FREE';

                const limit = getModelDailyLimit(selectedModel, userPlan, userRole);
                const usedToday = isSameDay(user?.aiLastUsageReset) ? (user?.aiUsedToday || 0) : 0;
                if (usedToday >= limit) {
                    return NextResponse.json({
                        response: buildDailyLimitResponse(selectedModel),
                        conversationId: conversationId || `conv_${Date.now()}`,
                        metadata: { intent: 'subscription_info', confidence: 1, processingTimeMs: 0, limitReached: true, model: selectedModel },
                    });
                }

                await prisma.user.update({
                    where: { id: (session.user as any).id },
                    data: {
                        aiUsedToday: usedToday + 1,
                        aiLastUsageReset: new Date(),
                    },
                });

                trustScore = await calculateTrustScore((session.user as any).id);
                userMemories = (await getUserMemories((session.user as any).id)).slice(0, 8).map(m => ({ key: m.key, value: m.value }));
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

        let dbKnowledge = '';
        try {
            const knowledge = await searchKnowledge(message);
            dbKnowledge = knowledge.slice(0, selectedModel === 'gs-5.2' ? 5 : 2).map(k => `${k.title}: ${k.content}`).join('\n\n');
        } catch { /* DB knowledge is optional */ }

        // Process through GS AI independent engine
        const result = processMessage(fullMessage, dbConversationId || undefined, {
            model: selectedModel,
            userName: session?.user?.name || undefined,
            fileName,
            history,
            userMemories,
            dbKnowledge,
            trustScore,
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

                const facts = extractMemoryFacts(message);
                for (const fact of facts) {
                    const exists = await prisma.memory.findFirst({
                        where: { userId: (session.user as any).id, type: 'USER', key: fact.key, value: fact.value },
                    });
                    if (!exists) {
                        await prisma.memory.create({
                            data: { userId: (session.user as any).id, type: 'USER', key: fact.key, value: fact.value },
                        });
                    }
                }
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
