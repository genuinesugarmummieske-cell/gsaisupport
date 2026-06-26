import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import { logAction } from '@/lib/ai/audit-logger';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const isAdmin = (session.user as any).role === 'ADMIN';
        const userId = (session.user as any).id;

        if (isAdmin) {
            const users = await prisma.user.findMany({
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    email: true,
                    name: true,
                    role: true,
                    trustScore: true,
                    status: true,
                    aiPlan: true,
                    aiPlanStatus: true,
                    aiPlanExpiresAt: true,
                    aiDailyLimit: true,
                    aiUsedToday: true,
                    createdAt: true,
                    updatedAt: true,
                    _count: { select: { conversations: true, messages: true } },
                },
            });
            return NextResponse.json(users);
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                trustScore: true,
                status: true,
                aiPlan: true,
                aiPlanStatus: true,
                aiPlanExpiresAt: true,
                aiDailyLimit: true,
                aiUsedToday: true,
                createdAt: true,
            },
        });

        return NextResponse.json(user);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user || (session.user as any).role !== 'ADMIN') {
            return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
        }

        const { userId, action, ...data } = await request.json();

        if (action === 'suspend') {
            await prisma.user.update({
                where: { id: userId },
                data: { status: 'SUSPENDED' },
            });
            await logAction('USER_SUSPENDED', (session.user as any).id, userId, 'Admin suspended user');
            return NextResponse.json({ success: true, action: 'suspended' });
        }

        if (action === 'activate') {
            await prisma.user.update({
                where: { id: userId },
                data: { status: 'ACTIVE' },
            });
            await logAction('USER_ACTIVATED', (session.user as any).id, userId, 'Admin activated user');
            return NextResponse.json({ success: true, action: 'activated' });
        }

        if (action === 'updateTrust') {
            await prisma.user.update({
                where: { id: userId },
                data: { trustScore: data.trustScore },
            });
            return NextResponse.json({ success: true, action: 'trust_updated' });
        }

        if (action === 'setAiPlan') {
            const plan = String(data.aiPlan || 'FREE').toUpperCase();
            const allowedPlans = ['FREE', 'PRO', 'ULTRA'];
            if (!allowedPlans.includes(plan)) {
                return NextResponse.json({ error: 'Invalid AI plan' }, { status: 400 });
            }

            const expiresAt = data.days && Number(data.days) > 0
                ? new Date(Date.now() + Number(data.days) * 24 * 60 * 60 * 1000)
                : null;

            await prisma.user.update({
                where: { id: userId },
                data: {
                    aiPlan: plan,
                    aiPlanStatus: plan === 'FREE' ? 'ACTIVE' : 'ACTIVE',
                    aiPlanExpiresAt: expiresAt,
                    aiDailyLimit: plan === 'FREE' ? 20 : plan === 'PRO' ? 150 : 500,
                },
            });
            await logAction('AI_PLAN_UPDATED', (session.user as any).id, userId, `AI plan changed to ${plan}`);
            return NextResponse.json({ success: true, action: 'ai_plan_updated' });
        }

        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
    }
}
