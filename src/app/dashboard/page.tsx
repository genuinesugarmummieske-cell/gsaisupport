'use client';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function DashboardPage() {
    const { data: session } = useSession();
    const [conversations, setConversations] = useState<any[]>([]);
    const [notifications, setNotifications] = useState<any[]>([]);

    useEffect(() => {
        fetch('/api/conversations').then(r => r.json()).then(d => setConversations(Array.isArray(d) ? d.slice(0, 5) : []));
        fetch('/api/notifications').then(r => r.json()).then(d => setNotifications(Array.isArray(d) ? d.filter((n: any) => !n.read).slice(0, 5) : []));
    }, []);

    return (
        <div className="page-content">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Welcome, {session?.user?.name || 'Member'} 👋</h1>
                    <p className="page-subtitle">Your personal AI assistant is ready to help</p>
                </div>
                <Link href="/dashboard/chat" className="btn btn-primary">💬 Start Chat</Link>
            </div>

            <div className="grid grid-3" style={{ marginBottom: '32px' }}>
                <Link href="/dashboard/chat" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🤖</div>
                    <h3 style={{ fontFamily: 'var(--font-royal)', marginBottom: '6px' }}>AI Chat</h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Talk to GS AI</p>
                </Link>
                <Link href="/dashboard/history" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '12px' }}>📜</div>
                    <h3 style={{ fontFamily: 'var(--font-royal)', marginBottom: '6px' }}>Chat History</h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{conversations.length} conversations</p>
                </Link>
                <Link href="/dashboard/notifications" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🔔</div>
                    <h3 style={{ fontFamily: 'var(--font-royal)', marginBottom: '6px' }}>Notifications</h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{notifications.length} unread</p>
                </Link>
            </div>

            <div className="grid grid-2">
                <div className="card">
                    <h3 className="card-title" style={{ marginBottom: '16px' }}>💬 Recent Conversations</h3>
                    {conversations.length === 0 ? (
                        <div className="empty-state" style={{ padding: '24px' }}>
                            <p>No conversations yet. Start a chat!</p>
                        </div>
                    ) : (
                        conversations.map((conv: any) => (
                            <div key={conv.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-color)' }}>
                                <div style={{ fontWeight: 500, fontSize: '0.88rem' }}>{conv.title}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                                    {conv._count?.messages || 0} messages · {new Date(conv.updatedAt).toLocaleDateString()}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="card">
                    <h3 className="card-title" style={{ marginBottom: '16px' }}>🔔 Recent Notifications</h3>
                    {notifications.length === 0 ? (
                        <div className="empty-state" style={{ padding: '24px' }}>
                            <p>All caught up!</p>
                        </div>
                    ) : (
                        notifications.map((n: any) => (
                            <div key={n.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-color)' }}>
                                <div style={{ fontWeight: 500, fontSize: '0.88rem' }}>{n.title}</div>
                                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{n.message}</div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
