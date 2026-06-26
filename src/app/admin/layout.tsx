'use client';
import { useSession, signOut } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

// SVG Icons for navigation
const DashboardIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
);
const ChatIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
);
const UsersIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
);
const BrainIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
    </svg>
);
const BookIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
);
const GlobeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
);
const ClipboardIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    </svg>
);
const TerminalIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
    </svg>
);
const LogOutIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px' }}>
        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
    </svg>
);
const ShieldIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '20px', height: '20px' }}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
);

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession();
    const router = useRouter();
    const pathname = usePathname();
    const [systemStatus, setSystemStatus] = useState<any>(null);

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/auth/login');
        } else if (status === 'authenticated' && (session?.user as any)?.role !== 'ADMIN') {
            router.push('/dashboard');
        }
    }, [status, session, router]);

    useEffect(() => {
        fetch('/api/system?view=status')
            .then(r => r.json())
            .then(setSystemStatus)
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
        { href: '/admin', label: 'Dashboard', icon: <DashboardIcon /> },
        { href: '/admin/conversations', label: 'Conversations', icon: <ChatIcon /> },
        { href: '/admin/users', label: 'Users', icon: <UsersIcon /> },
        { href: '/admin/memory', label: 'Memory', icon: <BrainIcon /> },
        { href: '/admin/knowledge', label: 'Knowledge Base', icon: <BookIcon /> },
        { href: '/admin/broadcast', label: 'Broadcast', icon: <GlobeIcon /> },
        { href: '/admin/logs', label: 'Audit Logs', icon: <ClipboardIcon /> },
    ];

    const statusColor = systemStatus?.statusCode === 'GREEN' ? 'green' :
        systemStatus?.statusCode === 'YELLOW' ? 'yellow' : 'red';

    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <h1>
                        <ShieldIcon />
                        GS AI
                    </h1>
                    <div className="subtitle">Admin Control Panel</div>
                </div>

                <nav className="sidebar-nav" style={{ flex: 1 }}>
                    <div className="nav-section">
                        <div className="nav-section-label">Main</div>
                        {navItems.map(item => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`nav-link ${pathname === item.href ? 'active' : ''}`}
                            >
                                <span className="icon">{item.icon}</span>
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    <div className="nav-section">
                        <div className="nav-section-label">AI Chat</div>
                        <Link href="/admin/chat" className={`nav-link ${pathname === '/admin/chat' ? 'active' : ''}`}>
                            <span className="icon"><TerminalIcon /></span>
                            AI Chat Console
                        </Link>
                    </div>
                </nav>

                <div className="sidebar-footer">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                        <span className={`status-badge ${statusColor}`}>
                            <span className={`status-dot ${statusColor}`}></span>
                            {systemStatus?.statusLabel || 'Loading...'}
                        </span>
                        <span className="version-badge">v{systemStatus?.version || '23.1.0'}</span>
                    </div>
                    <button onClick={() => signOut({ callbackUrl: '/auth/login' })} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
                        <LogOutIcon /> Sign Out
                    </button>
                </div>
            </aside>

            <main className="main-content">
                <div className="topbar">
                    <div>
                        <div className="topbar-title">
                            {navItems.find(n => n.href === pathname)?.label || 'Admin Panel'}
                        </div>
                    </div>
                    <div className="topbar-actions">
                        <div className="avatar lg">M</div>
                        <div>
                            <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{session?.user?.name || 'Admin Mary G'}</div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Administrator</div>
                        </div>
                    </div>
                </div>
                {children}
            </main>
        </div>
    );
}
