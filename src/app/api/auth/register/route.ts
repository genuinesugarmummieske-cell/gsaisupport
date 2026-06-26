import { NextRequest, NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import prisma from '@/lib/prisma';
import { logAction } from '@/lib/ai/audit-logger';
import { gsEmailShell, sendGsEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
    try {
        const { email, name, password } = await request.json();

        if (!email || !name || !password) {
            return NextResponse.json(
                { error: 'Email, name, and password are required' },
                { status: 400 }
            );
        }

        if (password.length < 8) {
            return NextResponse.json(
                { error: 'Password must be at least 8 characters' },
                { status: 400 }
            );
        }

        // Check if user exists
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) {
            return NextResponse.json(
                { error: 'An account with this email already exists' },
                { status: 409 }
            );
        }

        const passwordHash = await hash(password, 12);

        const user = await prisma.user.create({
            data: {
                email,
                name,
                passwordHash,
                role: 'MEMBER',
                status: 'ACTIVE',
                trustScore: 50,
            },
        });

        await logAction('USER_REGISTERED', user.id, undefined, `New user: ${name} (${email})`);

        // Notify admin
        const admins = await prisma.user.findMany({ where: { role: 'ADMIN' } });
        for (const admin of admins) {
            await prisma.notification.create({
                data: {
                    userId: admin.id,
                    type: 'info',
                    title: '👤 New User Registration',
                    message: `${name} (${email}) has registered.`,
                },
            });
        }

        await sendGsEmail({
            to: email,
            subject: 'Welcome to GS AI',
            html: gsEmailShell(`
                <p>Hello ${name},</p>
                <p>Welcome to GS AI, the official support assistant for Genuine Sugar Mummies and Admin Mary G.</p>
                <p>You can ask GS AI about safe connections, packages, profile advice, scam prevention, app download help, and official website pages.</p>
                <p>
                  <a href="https://genuinesugarmummies.co.ke" style="color:#0f766e;font-weight:700;">Open Genuine Sugar Mummies Kenya</a><br>
                  <a href="https://genuinesugarmummies.com" style="color:#0f766e;font-weight:700;">Open Genuine Sugar Mummies Global</a><br>
                  <a href="https://genuinesugarmummies.co.ke/base-release.apk" style="color:#0f766e;font-weight:700;">Download the GS dating app</a>
                </p>
            `),
        });

        return NextResponse.json({
            success: true,
            user: { id: user.id, email: user.email, name: user.name },
        });
    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json(
            { error: 'Registration failed' },
            { status: 500 }
        );
    }
}
