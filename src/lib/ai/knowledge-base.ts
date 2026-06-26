import prisma from '@/lib/prisma';

export type KBCategory = 'rules' | 'safety' | 'policies' | 'custom' | 'best-practices';

export async function getKnowledgeEntries(category?: string, activeOnly: boolean = true) {
    const where: any = {};
    if (category) where.category = category;
    if (activeOnly) where.isActive = true;

    return await prisma.knowledgeBase.findMany({
        where,
        orderBy: { updatedAt: 'desc' },
    });
}

export async function createKnowledgeEntry(
    title: string,
    content: string,
    category: KBCategory,
    uploadedBy: string
) {
    return await prisma.knowledgeBase.create({
        data: {
            title,
            content,
            category,
            uploadedBy,
        },
    });
}

export async function updateKnowledgeEntry(
    id: string,
    data: { title?: string; content?: string; category?: string; isActive?: boolean }
) {
    const existing = await prisma.knowledgeBase.findUnique({ where: { id } });

    return await prisma.knowledgeBase.update({
        where: { id },
        data: {
            ...data,
            version: (existing?.version || 0) + 1,
        },
    });
}

export async function deleteKnowledgeEntry(id: string) {
    return await prisma.knowledgeBase.delete({ where: { id } });
}

export async function searchKnowledge(query: string) {
    return await prisma.knowledgeBase.findMany({
        where: {
            isActive: true,
            OR: [
                { title: { contains: query } },
                { content: { contains: query } },
            ],
        },
        orderBy: { updatedAt: 'desc' },
    });
}

export async function getKnowledgeForAI(): Promise<string> {
    const entries = await prisma.knowledgeBase.findMany({
        where: { isActive: true },
        orderBy: { category: 'asc' },
    });

    if (entries.length === 0) return '';

    let knowledge = '\n\n--- PLATFORM KNOWLEDGE BASE ---\n';
    const categories: string[] = Array.from(new Set(entries.map((e: { category: string }) => e.category)));

    for (const cat of categories) {
        knowledge += `\n## ${cat.toUpperCase()}\n`;
        entries
            .filter((e: { category: string }) => e.category === cat)
            .forEach((e: { title: string; content: string }) => {
                knowledge += `### ${e.title}\n${e.content}\n\n`;
            });
    }

    return knowledge;
}
