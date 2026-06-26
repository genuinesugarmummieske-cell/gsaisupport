import { NextRequest, NextResponse } from 'next/server';
import { compare, hash } from 'bcryptjs';
import prisma from '@/lib/prisma';
import { gsEmailShell, sendGsEmail } from '@/lib/email';
import { logAction } from '@/lib/ai/audit-logger';

function generateCode(): string {
    return String(Math.floor(100000 + Math.random() * 900000));
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const mode = body.mode || 'request';
        const email = String(body.email || '').trim().toLowerCase();

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        if (mode === 'request') {
            const user = await prisma.user.findUnique({ where: { email } });

            if (user) {
                const code = generateCode();
                const codeHash = await hash(code, 12);
                const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

                await prisma.passwordResetToken.create({
                    data: { userId: user.id, email, codeHash, expiresAt },
                });

                await sendGsEmail({
                    to: email,
                    subject: 'Your GS AI password reset code',
                    html: gsEmailShell(`
                        <p>Hello ${user.name},</p>
                        <p>Use this one-time code to reset your GS AI password:</p>
                        <div style="font-size:28px;font-weight:800;letter-spacing:6px;color:#0f766e;background:#ecfeff;border:1px solid #99f6e4;border-radius:12px;padding:18px;text-align:center;margin:18px 0;">${code}</div>
                        <p>This code expires in 15 minutes. If you did not request this reset, ignore this email or contact Admin Mary G immediately.</p>
                        <p><a href="https://genuinesugarmummies.co.ke/contact-us" style="color:#0f766e;font-weight:700;">Contact Admin Mary G</a></p>
                    `),
                });

                await logAction('PASSWORD_RESET_REQUESTED', user.id, user.id, `Password reset requested for ${email}`);
            }

            return NextResponse.json({
                success: true,
                message: 'If the email exists, a reset code has been sent.',
            });
        }

        if (mode === 'confirm') {
            const code = String(body.code || '').trim();
            const password = String(body.password || '');

            if (!code || !password) {
                return NextResponse.json({ error: 'Code and new password are required' }, { status: 400 });
            }

            if (password.length < 8) {
                return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 });
            }

            const tokens = await prisma.passwordResetToken.findMany({
                where: {
                    email,
                    usedAt: null,
                    expiresAt: { gt: new Date() },
                },
                orderBy: { createdAt: 'desc' },
                take: 5,
            });

            let matchedToken = null as (typeof tokens)[number] | null;
            for (const token of tokens) {
                if (await compare(code, token.codeHash)) {
                    matchedToken = token;
                    break;
                }
            }

            if (!matchedToken) {
                return NextResponse.json({ error: 'Invalid or expired reset code' }, { status: 400 });
            }

            const passwordHash = await hash(password, 12);
            await prisma.$transaction([
                prisma.user.update({
                    where: { id: matchedToken.userId },
                    data: { passwordHash },
                }),
                prisma.passwordResetToken.update({
                    where: { id: matchedToken.id },
                    data: { usedAt: new Date() },
                }),
            ]);

            await logAction('PASSWORD_RESET_COMPLETED', matchedToken.userId, matchedToken.userId, `Password reset completed for ${email}`);

            return NextResponse.json({ success: true, message: 'Password reset successful. You can now sign in.' });
        }

        return NextResponse.json({ error: 'Invalid reset action' }, { status: 400 });
    } catch (error) {
        console.error('Password reset error:', error);
        return NextResponse.json({ error: 'Password reset failed' }, { status: 500 });
    }
}
