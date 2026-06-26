'use client';
import { useSession, signOut } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession();
    const router = useRouter();
    const pathname = usePathname();
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/auth/login');
        }
    }, [status, router]);

    useEffect(() => {
        fetch('/api/notifications')
            .then(r => r.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setUnreadCount(data.filter((n: any) => !n.read).length);
                }
            })
            .catch(() => { });
    }, []);

    if (status === 'loading') {
        return (
            <div className="auth-page">
                <div className="loading-spinner" style={{ width: '40px', height: '40px' }}></div>
            </div>
        );
    }

    const navItems = [
        { href: '/dashboard', label: 'Home', icon: '🏠' },
        { href: '/dashboard/chat', label: 'AI Chat', icon: '💬' },
        { href: '/dashboard/history', label: 'History', icon: '📜' },
        { href: '/dashboard/notifications', label: 'Notifications', icon: '🔔' },
    ];

    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <h1>👑 GS AI</h1>
                    <div className="subtitle">Member Portal</div>
                </div>

                <nav className="sidebar-nav">
                    <div className="nav-section">
                        <div className="nav-section-label">Navigation</div>
                        {navItems.map(item => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`nav-link ${pathname === item.href ? 'active' : ''}`}
                            >
                                <span className="icon">{item.icon}</span>
                                {item.label}
                                {item.href === '/dashboard/notifications' && unreadCount > 0 && (
                                    <span style={{
                                        marginLeft: 'auto', background: 'var(--status-red)', color: 'white',
                                        fontSize: '0.65rem', fontWeight: 700, width: '20px', height: '20px',
                                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        {unreadCount}
                                    </span>
                                )}
                            </Link>
                        ))}
                    </div>
                </nav>

                <div className="sidebar-footer">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                        <div className="avatar">{session?.user?.name?.charAt(0)?.toUpperCase() || '?'}</div>
                        <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>{session?.user?.name}</div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Member</div>
                        </div>
                    </div>
                    <button onClick={() => signOut({ callbackUrl: '/auth/login' })} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
                        🚪 Sign Out
                    </button>
                </div>
            </aside>

            <main className="main-content">
                <div className="topbar">
                    <div className="topbar-title">
                        {navItems.find(n => n.href === pathname)?.label || 'Dashboard'}
                    </div>
                    <div className="topbar-actions">
                        <span className="version-badge">v1.0.0</span>
                    </div>
                </div>
                {children}
            </main>
        </div>
    );
}
