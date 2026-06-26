import { hash } from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // Create Admin Mary
    const adminPassword = await hash(process.env.ADMIN_PASSWORD || 'Admin@Mary2024!', 12);

    const admin = await prisma.user.upsert({
        where: { email: process.env.ADMIN_EMAIL || 'admin@genuinesugarmummies.com' },
        update: {},
        create: {
            email: process.env.ADMIN_EMAIL || 'admin@genuinesugarmummies.com',
            name: 'Admin Mary',
            passwordHash: adminPassword,
            role: 'ADMIN',
            trustScore: 100,
            status: 'ACTIVE',
        },
    });

    console.log('👑 Admin Mary created:', admin.email);

    // Create System Status
    await prisma.systemStatus.upsert({
        where: { id: 'system-status-main' },
        update: {},
        create: {
            id: 'system-status-main',
            version: process.env.SYSTEM_VERSION || '1.0.0',
            statusCode: 'GREEN',
            statusLabel: 'Stable',
        },
    });

    console.log('🟢 System status initialized');

    // Seed initial knowledge base
    const knowledgeEntries = [
        {
            title: 'Platform Mission',
            content: 'Genuine Sugar Mummies is a premium platform connecting verified sugar mummies with genuine, respectful individuals. Our mission is to provide a safe, authentic, and trustworthy dating experience.',
            category: 'rules',
            uploadedBy: admin.id,
        },
        {
            title: 'No Scam Policy',
            content: 'Any user found engaging in scam activities, requesting money, or impersonating others will be immediately suspended and permanently banned. We have zero tolerance for fraudulent behavior.',
            category: 'safety',
            uploadedBy: admin.id,
        },
        {
            title: 'Verification Process',
            content: 'All sugar mummies undergo a verification process. Users can upload ID documents and profile photos for verification. Verified profiles receive a trust badge and higher visibility.',
            category: 'policies',
            uploadedBy: admin.id,
        },
        {
            title: 'Communication Guidelines',
            content: 'Be respectful in all communications. No abusive language, threats, or harassment. Treat every member with dignity. Build genuine connections based on mutual respect.',
            category: 'best-practices',
            uploadedBy: admin.id,
        },
        {
            title: 'Privacy & Data Protection',
            content: 'User data is encrypted and protected. We never share personal information with third parties. Users have full control over their profile visibility and data.',
            category: 'policies',
            uploadedBy: admin.id,
        },
    ];

    for (const entry of knowledgeEntries) {
        await prisma.knowledgeBase.create({ data: entry });
    }

    console.log('📚 Knowledge base seeded with', knowledgeEntries.length, 'entries');

    // Create Admin memory
    await prisma.memory.create({
        data: {
            type: 'ADMIN',
            key: 'system_identity',
            value: 'GS ASMIN MARY G AI — Royal Senior Digital Intelligence. Loyal to Admin Mary.',
        },
    });

    await prisma.memory.create({
        data: {
            type: 'SYSTEM',
            key: 'initialization',
            value: `System initialized at ${new Date().toISOString()}`,
        },
    });

    console.log('🧠 Memory system initialized');

    // Initial audit log
    await prisma.auditLog.create({
        data: {
            actorId: admin.id,
            action: 'SYSTEM_INITIALIZED',
            details: 'GS ASMIN MARY G AI v1.0.0 — System seed complete',
        },
    });

    console.log('📋 Audit log initialized');
    console.log('✅ Database seeding complete!');
}

main()
    .catch((e) => {
        console.error('Seeding error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
