// GS AI — Admin Seed Script
// Run with: npx ts-node prisma/seed-admin.ts
// Or: node -e "require('./prisma/seed-admin')"

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function seedAdmin() {
    const email = process.env.ADMIN_EMAIL || 'harunmuyamurogo00@gmail.com';
    const password = process.env.ADMIN_PASSWORD || 'MaryG@Admin2024!';
    const name = 'Admin Mary G';

    console.log('Seeding admin user...');
    console.log('Email:', email);

    const hash = await bcrypt.hash(password, 12);

    const user = await prisma.user.upsert({
        where: { email },
        update: {
            name,
            passwordHash: hash,
            role: 'ADMIN',
            status: 'ACTIVE',
            trustScore: 100.0,
        },
        create: {
            email,
            name,
            passwordHash: hash,
            role: 'ADMIN',
            status: 'ACTIVE',
            trustScore: 100.0,
        },
    });

    console.log('Admin user created/updated:', user.id);
    console.log('Login at: /auth/login');
    console.log('Admin dashboard at: /admin');

    // Also create system status entry
    const existing = await prisma.systemStatus.findFirst();
    if (!existing) {
        await prisma.systemStatus.create({
            data: {
                version: '23.1.0',
                statusCode: 'GREEN',
                statusLabel: 'Stable',
            },
        });
        console.log('System status initialized.');
    }

    await prisma.$disconnect();
}

seedAdmin().catch((e) => {
    console.error('Seed error:', e);
    prisma.$disconnect();
    process.exit(1);
});

module.exports = { seedAdmin };
