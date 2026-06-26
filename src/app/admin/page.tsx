'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

// SVG Icon Components
const UsersIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px' }}>
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
);
const CheckIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
);
const BanIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
        <circle cx="12" cy="12" r="10" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    </svg>
);
const ChatIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
);
const MailIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
);
const BookIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
);
const ActivityIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
);
const BrainIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
    </svg>
);
const ShieldIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
);
const ClipboardIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
        <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    </svg>
);
const GlobeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
        <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
);

export default function AdminDashboard() {
    const { data: session, status: authStatus } = useSession();
    const router = useRouter();
    const [stats, setStats] = useState<any>(null);
    const [logs, setLogs] = useState<any[]>([]);
    const [sysStatus, setSysStatus] = useState<any>(null);

    useEffect(() => {
        if (authStatus === 'unauthenticated') router.push('/auth/login');
    }, [authStatus, router]);

    useEffect(() => {
        if (authStatus === 'authenticated') {
            // Check if user is admin
            if ((session?.user as any)?.role !== 'ADMIN') {
                router.push('/');
                return;
            }
            Promise.all([
                fetch('/api/system?view=stats').then(r => r.json()),
                fetch('/api/system?view=status').then(r => r.json()),
                fetch('/api/system?view=logs').then(r => r.json()),
            ]).then(([s, st, l]) => {
                setStats(s);
                setSysStatus(st);
                setLogs(Array.isArray(l) ? l.slice(0, 10) : []);
            }).catch(console.error);
        }
    }, [authStatus, session, router]);

    if (authStatus === 'loading') return <div className="page-content"><p>Loading...</p></div>;
    if (!session) return null;

    const statCards = [
        { label: 'Total Users', value: stats?.totalUsers || 0, icon: <UsersIcon />, color: '#3b82f6' },
        { label: 'Active Users', value: stats?.activeUsers || 0, icon: <CheckIcon />, color: '#10b981' },
        { label: 'Suspended', value: stats?.suspendedUsers || 0, icon: <BanIcon />, color: '#ef4444' },
        { label: 'Conversations', value: stats?.totalConversations || 0, icon: <ChatIcon />, color: '#8b5cf6' },
        { label: 'Messages', value: stats?.totalMessages || 0, icon: <MailIcon />, color: '#f59e0b' },
        { label: 'Knowledge Entries', value: stats?.totalKnowledge || 0, icon: <BookIcon />, color: '#06b6d4' },
        { label: 'Recent Activity', value: stats?.recentActivityCount || 0, icon: <ActivityIcon />, color: '#ec4899' },
    ];

    const adminLinks = [
        { label: 'User Management', href: '/admin/users', icon: <UsersIcon />, desc: 'View, edit, suspend users' },
        { label: 'Conversations', href: '/admin/conversations', icon: <ChatIcon />, desc: 'Monitor all user conversations' },
        { label: 'Knowledge Base', href: '/admin/knowledge', icon: <BookIcon />, desc: 'Add and manage AI knowledge' },
        { label: 'Memory System', href: '/admin/memory', icon: <BrainIcon />, desc: 'View AI memory and preferences' },
        { label: 'Chat Monitor', href: '/admin/chat', icon: <ShieldIcon />, desc: 'Live chat monitoring' },
        { label: 'Broadcast', href: '/admin/broadcast', icon: <GlobeIcon />, desc: 'Send messages to all users' },
        { label: 'Audit Logs', href: '/admin/logs', icon: <ClipboardIcon />, desc: 'System activity and audit trail' },
    ];

    return (
        <div className="page-content">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Admin Dashboard</h1>
                    <p className="page-subtitle">GS AI System Overview — Welcome, {session.user?.name || 'Admin'}</p>
                </div>
                <div className={`status-badge ${sysStatus?.statusCode === 'GREEN' ? 'green' : sysStatus?.statusCode === 'YELLOW' ? 'yellow' : 'red'}`}>
                    <span className={`status-dot ${sysStatus?.statusCode === 'GREEN' ? 'green' : sysStatus?.statusCode === 'YELLOW' ? 'yellow' : 'red'}`}></span>
                    System {sysStatus?.statusLabel || 'Loading'}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-4" style={{ marginBottom: '32px' }}>
                {statCards.map((card, i) => (
                    <div className="card" key={i}>
                        <div className="card-header" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: card.color }}>{card.icon}</span>
                        </div>
                        <div className="card-value">{card.value}</div>
                        <div className="card-label">{card.label}</div>
                    </div>
                ))}
            </div>

            {/* Quick Access Links */}
            <div style={{ marginBottom: '32px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px', color: 'var(--text-primary)' }}>Admin Controls</h2>
                <div className="grid grid-4">
                    {adminLinks.map((link, i) => (
                        <button
                            key={i}
                            className="card"
                            onClick={() => router.push(link.href)}
                            style={{ cursor: 'pointer', textAlign: 'left', border: '1px solid var(--border-default)', transition: 'border-color 0.2s, transform 0.2s' }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--green)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-default)'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
                        >
                            <div style={{ color: 'var(--green)', marginBottom: '8px' }}>{link.icon}</div>
                            <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)', marginBottom: '4px' }}>{link.label}</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{link.desc}</div>
                        </button>
                    ))}
                </div>
            </div>

            {/* System Info + Recent Activity */}
            <div className="grid grid-2">
                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <ClipboardIcon /> Recent Activity
                        </h3>
                    </div>
                    {logs.length === 0 ? (
                        <div className="empty-state">
                            <div style={{ color: 'var(--text-tertiary)' }}><ClipboardIcon /></div>
                            <h3>No recent activity</h3>
                            <p>System activity will appear here</p>
                        </div>
                    ) : (
                        <div>
                            {logs.map((log: any) => (
                                <div className="log-entry" key={log.id}>
                                    <div className="log-icon" style={{ color: 'var(--green)' }}>
                                        <ActivityIcon />
                                    </div>
                                    <div className="log-details">
                                        <div className="log-action">{log.action}</div>
                                        <div className="log-time">
                                            {new Date(log.timestamp).toLocaleString()}
                                            {log.details && ` — ${log.details}`}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <BrainIcon /> System Intelligence
                        </h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div className="glass-panel">
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>AI Core</div>
                            <div style={{ fontSize: '0.95rem', fontWeight: 500 }}>GS AI Independent Brain</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                                Self-contained AI Engine — Active
                            </div>
                        </div>
                        <div className="glass-panel">
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Version</div>
                            <div style={{ fontSize: '0.95rem', fontWeight: 500 }}>v{sysStatus?.version || '23.1.0'}</div>
                        </div>
                        <div className="glass-panel">
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Owner</div>
                            <div style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--gold-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <ShieldIcon /> Admin Mary G
                            </div>
                        </div>
                        <div className="glass-panel">
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Platforms</div>
                            <div style={{ fontSize: '0.85rem' }}>genuinesugarmummies.com</div>
                            <div style={{ fontSize: '0.85rem' }}>genuinesugarmummies.co.ke</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
