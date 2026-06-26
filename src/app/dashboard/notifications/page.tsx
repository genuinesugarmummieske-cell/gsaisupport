'use client';
import { useEffect, useState } from 'react';

export default function UserNotificationsPage() {
    const [notifications, setNotifications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/notifications')
            .then(r => r.json())
            .then(data => { setNotifications(Array.isArray(data) ? data : []); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const markAsRead = async (id: string) => {
        await fetch('/api/notifications', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id }),
        });
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const typeIcons: Record<string, string> = {
        announcement: '📢',
        info: 'ℹ️',
        warning: '⚠️',
        alert: '🚨',
    };

    return (
        <div className="page-content">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Notifications</h1>
                    <p className="page-subtitle">{notifications.filter(n => !n.read).length} unread</p>
                </div>
            </div>

            {loading ? (
                <div className="empty-state"><div className="loading-spinner"></div></div>
            ) : notifications.length === 0 ? (
                <div className="empty-state">
                    <div className="icon">🔔</div>
                    <h3>No notifications</h3>
                    <p>You&apos;re all caught up!</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {notifications.map((n: any) => (
                        <div className="card" key={n.id} style={{
                            opacity: n.read ? 0.6 : 1,
                            borderLeft: n.read ? 'none' : '3px solid var(--gold-primary)',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                <div style={{ fontSize: '1.5rem' }}>{typeIcons[n.type] || '🔔'}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '4px' }}>{n.title}</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{n.message}</div>
                                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                                        {new Date(n.createdAt).toLocaleString()}
                                    </div>
                                </div>
                                {!n.read && (
                                    <button className="btn btn-secondary btn-sm" onClick={() => markAsRead(n.id)}>
                                        ✓ Read
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
