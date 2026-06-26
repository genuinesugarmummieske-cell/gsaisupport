import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';
import { getAuditLogs, getSystemStatus, updateSystemStatus, getDashboardStats } from '@/lib/ai/audit-logger';

export async function GET(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user || (session.user as any).role !== 'ADMIN') {
            return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
        }

        const { searchParams } = new URL(request.url);
        const view = searchParams.get('view');

        if (view === 'stats') {
            const stats = await getDashboardStats();
            return NextResponse.json(stats);
        }

        if (view === 'status') {
            const status = await getSystemStatus();
            return NextResponse.json(status);
        }

        if (view === 'logs') {
            const action = searchParams.get('action') || undefined;
            const logs = await getAuditLogs({ action });
            return NextResponse.json(logs);
        }

        // Default: return all
        const [stats, status, logs] = await Promise.all([
            getDashboardStats(),
            getSystemStatus(),
            getAuditLogs(undefined, 20),
        ]);

        return NextResponse.json({ stats, status, logs });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch system data' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user || (session.user as any).role !== 'ADMIN') {
            return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
        }

        const { statusCode, statusLabel } = await request.json();
        const status = await updateSystemStatus(statusCode, statusLabel);

        return NextResponse.json(status);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update system status' }, { status: 500 });
    }
}
