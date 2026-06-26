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

        const notifications = await prisma.notification.findMany({
            where: isAdmin ? {} : { userId },
            orderBy: { createdAt: 'desc' },
            take: 50,
        });

        return NextResponse.json(notifications);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch notifications' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user || (session.user as any).role !== 'ADMIN') {
            return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
        }

        const { title, message, type, broadcast } = await request.json();

        if (broadcast) {
            // Send to all users
            const users = await prisma.user.findMany({ where: { status: 'ACTIVE' } });
            const notifications = await Promise.all(
                users.map(user =>
                    prisma.notification.create({
                        data: { userId: user.id, type: type || 'announcement', title, message },
                    })
                )
            );
            return NextResponse.json({ success: true, count: notifications.length });
        }

        return NextResponse.json({ error: 'Specify broadcast: true for announcements' }, { status: 400 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to send notification' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await request.json();
        await prisma.notification.update({
            where: { id },
            data: { read: true },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update notification' }, { status: 500 });
    }
}
