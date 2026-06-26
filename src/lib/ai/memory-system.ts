import prisma from '@/lib/prisma';

export type MemoryType = 'USER' | 'ADMIN' | 'SYSTEM';

export async function getMemories(userId?: string, type?: MemoryType) {
    const where: any = {};
    if (userId) where.userId = userId;
    if (type) where.type = type;

    return await prisma.memory.findMany({
        where,
        orderBy: { timestamp: 'desc' },
        include: {
            user: { select: { id: true, name: true, email: true } },
        },
    });
}

export async function createMemory(
    key: string,
    value: string,
    type: MemoryType,
    userId?: string,
    editedBy?: string
) {
    return await prisma.memory.create({
        data: {
            key,
            value,
            type,
            userId,
            editedBy,
        },
    });
}

export async function updateMemory(id: string, value: string, editedBy: string) {
    return await prisma.memory.update({
        where: { id },
        data: {
            value,
            editedBy,
            timestamp: new Date(),
        },
    });
}

export async function deleteMemory(id: string) {
    return await prisma.memory.delete({ where: { id } });
}

export async function getUserMemories(userId: string) {
    return await prisma.memory.findMany({
        where: { userId, type: 'USER' },
        orderBy: { timestamp: 'desc' },
    });
}

export async function getAdminMemories() {
    return await prisma.memory.findMany({
        where: { type: 'ADMIN' },
        orderBy: { timestamp: 'desc' },
    });
}

export async function getSystemMemories() {
    return await prisma.memory.findMany({
        where: { type: 'SYSTEM' },
        orderBy: { timestamp: 'desc' },
    });
}

export async function logSystemMemory(key: string, value: string) {
    return await prisma.memory.create({
        data: {
            type: 'SYSTEM',
            key,
            value,
        },
    });
}
