'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [theme, setTheme] = useState('system');
    const [apiKey] = useState('gs-ai-' + Math.random().toString(36).substring(2, 15));
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (status === 'unauthenticated') router.push('/auth/login');
    }, [status, router]);

    const applyTheme = (t: string) => {
        setTheme(t);
        if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
        else if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
        else document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('gs-ai-theme', t);
    };

    useEffect(() => {
        const saved = localStorage.getItem('gs-ai-theme');
        if (saved) applyTheme(saved);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const copyKey = () => {
        navigator.clipboard.writeText(apiKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (status === 'loading') return null;
    if (!session) return null;

    return (
        <div className="app-layout">
            <main className="main-content">
                <div className="chat-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button className="header-btn" onClick={() => router.push('/')}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15,18 9,12 15,6" /></svg>
                        </button>
                        <div className="chat-header-title">Settings</div>
                    </div>
                </div>

                <div style={{ overflow: 'auto', flex: 1 }}>
                    <div className="settings-page">
                        {/* General */}
                        <div className="settings-section">
                            <h2>General</h2>
                            <div className="settings-row">
                                <label>Theme</label>
                                <div className="theme-toggle">
                                    {['system', 'light', 'dark'].map(t => (
                                        <button key={t} className={`theme-btn ${theme === t ? 'active' : ''}`} onClick={() => applyTheme(t)}>
                                            {t.charAt(0).toUpperCase() + t.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="settings-row">
                                <label>Language</label>
                                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>English</span>
                            </div>
                        </div>

                        {/* Account */}
                        <div className="settings-section">
                            <h2>Account</h2>
                            <div className="settings-row">
                                <label>Name</label>
                                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{session.user?.name || 'User'}</span>
                            </div>
                            <div className="settings-row">
                                <label>Email</label>
                                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{session.user?.email || '-'}</span>
                            </div>
                            <div className="settings-row">
                                <label>Plan</label>
                                <span className="badge badge-green">Free</span>
                            </div>
                        </div>

                        {/* API */}
                        <div className="settings-section">
                            <h2>API Key</h2>
                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                                Use this key to access GS AI via the API.
                            </p>
                            <div className="api-key-display">
                                <span style={{ flex: 1 }}>{apiKey.slice(0, 10)}...{apiKey.slice(-4)}</span>
                                <button className="copy-btn" onClick={copyKey}>
                                    {copied ? 'Copied!' : 'Copy'}
                                </button>
                            </div>
                        </div>

                        {/* Data */}
                        <div className="settings-section">
                            <h2>Data Controls</h2>
                            <div className="settings-row">
                                <label>Chat History</label>
                                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Saved</span>
                            </div>
                            <div className="settings-row">
                                <label>Shared links</label>
                                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>None</span>
                            </div>
                        </div>

                        {/* About */}
                        <div className="settings-section">
                            <h2>About</h2>
                            <div className="settings-row">
                                <label>Version</label>
                                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>GS AI v2.0</span>
                            </div>
                            <div className="settings-row">
                                <label>Engine</label>
                                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Independent NLP (No External APIs)</span>
                            </div>
                            <div className="settings-row">
                                <label>Models</label>
                                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Owner 4.1, Mary G 4.0, GS 5.1, GS 5.2</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
