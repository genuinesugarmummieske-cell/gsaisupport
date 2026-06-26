import prisma from '@/lib/prisma';

export async function createConversation(userId: string, title?: string) {
    return await prisma.conversation.create({
        data: {
            userId,
            title: title || 'New Conversation',
        },
    });
}

export async function getConversations(userId: string) {
    return await prisma.conversation.findMany({
        where: { userId },
        orderBy: { updatedAt: 'desc' },
        include: {
            messages: {
                orderBy: { timestamp: 'desc' },
                take: 1,
            },
            _count: { select: { messages: true } },
        },
    });
}

export async function getAllConversations() {
    return await prisma.conversation.findMany({
        orderBy: { updatedAt: 'desc' },
        include: {
            user: { select: { id: true, name: true, email: true, role: true } },
            messages: {
                orderBy: { timestamp: 'desc' },
                take: 1,
            },
            _count: { select: { messages: true } },
        },
    });
}

export async function getConversationMessages(conversationId: string) {
    return await prisma.message.findMany({
        where: { conversationId },
        orderBy: { timestamp: 'asc' },
    });
}

export async function addMessage(
    conversationId: string,
    role: 'user' | 'assistant' | 'system',
    content: string,
    userId?: string
) {
    const message = await prisma.message.create({
        data: {
            conversationId,
            role,
            content,
            userId,
        },
    });

    // Update conversation timestamp
    await prisma.conversation.update({
        where: { id: conversationId },
        data: { updatedAt: new Date() },
    });

    // Auto-generate title from first user message
    const conv = await prisma.conversation.findUnique({ where: { id: conversationId } });
    if (conv?.title === 'New Conversation' && role === 'user') {
        const title = content.substring(0, 60) + (content.length > 60 ? '...' : '');
        await prisma.conversation.update({
            where: { id: conversationId },
            data: { title },
        });
    }

    return message;
}

export async function deleteConversation(conversationId: string) {
    await prisma.message.deleteMany({ where: { conversationId } });
    await prisma.conversation.delete({ where: { id: conversationId } });
}

export async function getConversationById(conversationId: string) {
    return await prisma.conversation.findUnique({
        where: { id: conversationId },
        include: {
            user: { select: { id: true, name: true, email: true } },
            messages: { orderBy: { timestamp: 'asc' } },
        },
    });
}
