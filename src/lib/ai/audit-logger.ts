import prisma from '@/lib/prisma';

export async function logAction(
    action: string,
    actorId?: string,
    target?: string,
    details?: string
) {
    return await prisma.auditLog.create({
        data: { actorId, action, target, details },
    });
}

export async function getAuditLogs(
    filters?: {
        actorId?: string;
        action?: string;
        startDate?: Date;
        endDate?: Date;
    },
    take: number = 100
) {
    const where: any = {};

    if (filters?.actorId) where.actorId = filters.actorId;
    if (filters?.action) where.action = { contains: filters.action };
    if (filters?.startDate || filters?.endDate) {
        where.timestamp = {};
        if (filters.startDate) where.timestamp.gte = filters.startDate;
        if (filters.endDate) where.timestamp.lte = filters.endDate;
    }

    return await prisma.auditLog.findMany({
        where,
        orderBy: { timestamp: 'desc' },
        take,
        include: {
            actor: { select: { id: true, name: true, email: true, role: true } },
        },
    });
}

export async function getSystemStatus() {
    let status = await prisma.systemStatus.findFirst();

    if (!status) {
        status = await prisma.systemStatus.create({
            data: {
                version: process.env.SYSTEM_VERSION || '1.0.0',
                statusCode: 'GREEN',
                statusLabel: 'Stable',
            },
        });
    }

    return status;
}

export async function updateSystemStatus(
    statusCode: 'GREEN' | 'YELLOW' | 'RED',
    statusLabel: string
) {
    const status = await prisma.systemStatus.findFirst();

    if (status) {
        return await prisma.systemStatus.update({
            where: { id: status.id },
            data: { statusCode, statusLabel, lastChecked: new Date() },
        });
    }

    return await prisma.systemStatus.create({
        data: { statusCode, statusLabel },
    });
}

export async function getDashboardStats() {
    const [
        totalUsers,
        activeUsers,
        suspendedUsers,
        totalConversations,
        totalMessages,
        totalKnowledge,
        recentLogs,
    ] = await Promise.all([
        prisma.user.count(),
        prisma.user.count({ where: { status: 'ACTIVE' } }),
        prisma.user.count({ where: { status: 'SUSPENDED' } }),
        prisma.conversation.count(),
        prisma.message.count(),
        prisma.knowledgeBase.count({ where: { isActive: true } }),
        prisma.auditLog.count({
            where: {
                timestamp: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
            },
        }),
    ]);

    return {
        totalUsers,
        activeUsers,
        suspendedUsers,
        totalConversations,
        totalMessages,
        totalKnowledge,
        recentActivityCount: recentLogs,
    };
}
