import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { compare, hash } from 'bcryptjs';
import prisma from '@/lib/prisma';

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error('Email and password are required');
                }

                let user = await prisma.user.findUnique({
                    where: { email: credentials.email },
                });

                // Auto-create admin user if logging in with admin email and user doesn't exist
                const adminEmail = process.env.ADMIN_EMAIL || 'genuinesugarmummieske@gmail.com';
                const adminPassword = process.env.ADMIN_PASSWORD || 'MaryG@Admin2024!';

                if (!user && credentials.email === adminEmail) {
                    // First-time admin login — create the admin account automatically
                    const passwordHash = await hash(adminPassword, 12);
                    try {
                        user = await prisma.user.create({
                            data: {
                                email: adminEmail,
                                name: 'Admin Mary G',
                                passwordHash,
                                role: 'ADMIN',
                                status: 'ACTIVE',
                                trustScore: 100.0,
                            },
                        });
                    } catch (e) {
                        // User might have been created by another request
                        user = await prisma.user.findUnique({
                            where: { email: credentials.email },
                        });
                    }
                }

                if (!user) {
                    throw new Error('Invalid email or password');
                }

                if (user.status === 'SUSPENDED') {
                    throw new Error('Your account has been suspended. Contact admin.');
                }

                // For admin: also allow login with the env password directly
                let isValid = false;
                try {
                    isValid = await compare(credentials.password, user.passwordHash);
                } catch (e) {
                    isValid = false;
                }

                // Fallback: if password doesn't match hash, check against env password for admin
                if (!isValid && credentials.email === adminEmail && credentials.password === adminPassword) {
                    // Update the hash in DB to match
                    const newHash = await hash(adminPassword, 12);
                    await prisma.user.update({
                        where: { id: user.id },
                        data: { passwordHash: newHash },
                    });
                    isValid = true;
                }

                if (!isValid) {
                    throw new Error('Invalid email or password');
                }

                return {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    role: user.role,
                    status: user.status,
                };
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = (user as any).role;
                token.status = (user as any).status;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).id = token.id;
                (session.user as any).role = token.role;
                (session.user as any).status = token.status;
            }
            return session;
        },
    },
    pages: {
        signIn: '/auth/login',
    },
    session: {
        strategy: 'jwt',
        maxAge: 24 * 60 * 60, // 24 hours
    },
    secret: process.env.NEXTAUTH_SECRET,
};
