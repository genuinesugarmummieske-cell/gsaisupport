import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import { NextResponse } from 'next/server';

export async function getSession() {
    return await getServerSession(authOptions);
}

export async function requireAuth() {
    const session = await getSession();
    if (!session?.user) {
        throw new Error('Unauthorized');
    }
    return session;
}

export async function requireAdmin() {
    const session = await requireAuth();
    if ((session.user as any).role !== 'ADMIN') {
        throw new Error('Forbidden: Admin access required');
    }
    return session;
}

export function unauthorizedResponse() {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

export function forbiddenResponse() {
    return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
}

export function errorResponse(message: string, status: number = 500) {
    return NextResponse.json({ error: message }, { status });
}
