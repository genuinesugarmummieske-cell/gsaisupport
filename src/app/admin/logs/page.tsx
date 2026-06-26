'use client';
import { useEffect, useState } from 'react';

export default function AdminLogsPage() {
    const [logs, setLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/system?view=logs')
            .then(r => r.json())
            .then(data => { setLogs(Array.isArray(data) ? data : []); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const actionIcons: Record<string, string> = {
        SYSTEM_INITIALIZED: '🚀',
        USER_REGISTERED: '👤',
        USER_SUSPENDED: '🚫',
        USER_ACTIVATED: '✅',
        USER_FLAGGED: '⚠️',
        CHAT_MESSAGE: '💬',
        MESSAGE_BLOCKED: '🛡️',
        USER_AUTO_SUSPENDED: '🔒',
    };

    return (
        <div className="page-content">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Audit Logs</h1>
                    <p className="page-subtitle">Complete system activity trail</p>
                </div>
            </div>

            <div className="card">
                {loading ? (
                    <div className="empty-state"><div className="loading-spinner"></div></div>
                ) : logs.length === 0 ? (
                    <div className="empty-state">
                        <div className="icon">📋</div>
                        <h3>No logs yet</h3>
                    </div>
                ) : (
                    logs.map((log: any) => (
                        <div className="log-entry" key={log.id}>
                            <div className="log-icon">{actionIcons[log.action] || '📌'}</div>
                            <div className="log-details" style={{ flex: 1 }}>
                                <div className="log-action">{log.action}</div>
                                <div className="log-time">
                                    {log.actor?.name || 'System'} · {new Date(log.timestamp).toLocaleString()}
                                </div>
                                {log.details && (
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{log.details}</div>
                                )}
                            </div>
                            {log.target && (
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '4px 10px', background: 'var(--bg-input)', borderRadius: '8px' }}>
                                    {log.target.substring(0, 8)}...
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
