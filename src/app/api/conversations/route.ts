import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const userId = (session.user as any).id;
        const isAdmin = (session.user as any).role === 'ADMIN';

        const { searchParams } = new URL(request.url);
        const convId = searchParams.get('id');

        if (convId) {
            const conversation = await prisma.conversation.findUnique({
                where: { id: convId },
                include: { messages: { orderBy: { timestamp: 'asc' } }, user: { select: { name: true, email: true } } }
            });
            if (!conversation) return NextResponse.json({ error: 'Not found' }, { status: 404 });
            if (!isAdmin && conversation.userId !== userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
            return NextResponse.json(conversation);
        }

        const conversations = await prisma.conversation.findMany({
            where: isAdmin ? {} : { userId },
            include: { messages: { orderBy: { timestamp: 'desc' }, take: 1 }, user: { select: { name: true } } },
            orderBy: { updatedAt: 'desc' },
            take: 50,
        });

        return NextResponse.json(conversations);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch conversations' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        const { title } = await request.json();
        const conversation = await prisma.conversation.create({
            data: { userId: (session.user as any).id, title: title || 'New conversation' }
        });
        return NextResponse.json(conversation);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create conversation' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
        await prisma.message.deleteMany({ where: { conversationId: id } });
        await prisma.conversation.delete({ where: { id } });
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
    }
}
