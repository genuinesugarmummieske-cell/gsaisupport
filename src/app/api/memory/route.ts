import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const isAdmin = (session.user as any).role === 'ADMIN';
        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type') || undefined;

        const memories = await prisma.memory.findMany({
            where: {
                ...(type && type !== 'ALL' ? { type } : {}),
                ...(!isAdmin ? { userId: (session.user as any).id } : {}),
            },
            orderBy: { updatedAt: 'desc' },
        });

        return NextResponse.json(memories);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch memories' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user || (session.user as any).role !== 'ADMIN')
            return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
        const { key, value, type, userId } = await request.json();
        const memory = await prisma.memory.create({
            data: { key, value, type: type || 'SYSTEM', userId, editedBy: (session.user as any).id }
        });
        return NextResponse.json(memory);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create memory' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user || (session.user as any).role !== 'ADMIN')
            return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
        const { id, value } = await request.json();
        const memory = await prisma.memory.update({ where: { id }, data: { value } });
        return NextResponse.json(memory);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update memory' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user || (session.user as any).role !== 'ADMIN')
            return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
        await prisma.memory.delete({ where: { id } });
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete memory' }, { status: 500 });
    }
}
