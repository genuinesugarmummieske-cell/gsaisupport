import prisma from '@/lib/prisma';

interface TrustFactors {
    accountAge: number;      // days
    messageCount: number;
    flagCount: number;
    verificationStatus: boolean;
    reportCount: number;
}

export async function calculateTrustScore(userId: string): Promise<number> {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return 0;

    const messageCount = await prisma.message.count({
        where: { userId, role: 'user' },
    });

    const accountAgeDays = Math.floor(
        (Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24)
    );

    // Scoring factors
    let score = 50; // Base score

    // Account age bonus (up to +15)
    score += Math.min(accountAgeDays * 0.5, 15);

    // Activity bonus (up to +15)
    score += Math.min(messageCount * 0.3, 15);

    // Trust cap
    score = Math.min(Math.max(score, 0), 100);

    // Update user's trust score
    await prisma.user.update({
        where: { id: userId },
        data: { trustScore: Math.round(score * 10) / 10 },
    });

    return score;
}

export async function flagUser(userId: string, reason: string, flaggedBy: string) {
    // Reduce trust score
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return;

    const newScore = Math.max(user.trustScore - 15, 0);

    await prisma.user.update({
        where: { id: userId },
        data: { trustScore: newScore },
    });

    // Log the flag action
    await prisma.auditLog.create({
        data: {
            actorId: flaggedBy,
            action: 'USER_FLAGGED',
            target: userId,
            details: reason,
        },
    });

    // Create notification for admin
    const admins = await prisma.user.findMany({ where: { role: 'ADMIN' } });
    for (const admin of admins) {
        await prisma.notification.create({
            data: {
                userId: admin.id,
                type: 'alert',
                title: '⚠️ User Flagged',
                message: `User ${user.name} (${user.email}) was flagged: ${reason}`,
            },
        });
    }

    // Auto-suspend if score drops below 20
    if (newScore < 20) {
        await prisma.user.update({
            where: { id: userId },
            data: { status: 'SUSPENDED' },
        });

        await prisma.auditLog.create({
            data: {
                action: 'USER_AUTO_SUSPENDED',
                target: userId,
                details: `Auto-suspended due to low trust score: ${newScore}`,
            },
        });
    }
}

export async function analyzeMessage(content: string): Promise<{ safe: boolean; reason?: string }> {
    const lowerContent = content.toLowerCase();

    // Scam detection patterns
    const scamPatterns = [
        /send\s*(?:me\s*)?money/i,
        /western\s*union/i,
        /money\s*gram/i,
        /pay\s*(?:me|first|upfront|advance)/i,
        /bank\s*(?:account|details|transfer)/i,
        /gift\s*card/i,
        /bitcoin|crypto\s*(?:currency)?/i,
        /investment\s*opportunity/i,
        /nigerian?\s*prince/i,
        /lottery|inheritance/i,
    ];

    // Abuse detection
    const abusePatterns = [
        /(?:f+u+c+k|s+h+i+t|b+i+t+c+h|a+s+s+h+o+l+e)/i,
        /(?:kill|murder|threat|bomb|attack)/i,
        /(?:underage|minor|child)/i,
    ];

    for (const pattern of scamPatterns) {
        if (pattern.test(content)) {
            return { safe: false, reason: 'Potential scam detected' };
        }
    }

    for (const pattern of abusePatterns) {
        if (pattern.test(content)) {
            return { safe: false, reason: 'Potentially abusive content' };
        }
    }

    return { safe: true };
}

export async function getTrustReport() {
    const users = await prisma.user.findMany({
        where: { role: 'MEMBER' },
        orderBy: { trustScore: 'asc' },
        select: {
            id: true,
            name: true,
            email: true,
            trustScore: true,
            status: true,
            createdAt: true,
        },
    });

    const highRisk = users.filter(u => u.trustScore < 30);
    const monitoring = users.filter(u => u.trustScore >= 30 && u.trustScore < 60);
    const trusted = users.filter(u => u.trustScore >= 60);

    return { highRisk, monitoring, trusted, total: users.length };
}
