'use client';
import { useState } from 'react';

export default function AdminBroadcastPage() {
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [type, setType] = useState('announcement');
    const [sending, setSending] = useState(false);
    const [result, setResult] = useState<any>(null);

    const handleBroadcast = async () => {
        if (!title.trim() || !message.trim()) return;
        setSending(true);
        setResult(null);

        try {
            const res = await fetch('/api/notifications', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, message, type, broadcast: true }),
            });
            const data = await res.json();
            setResult(data);
            if (data.success) {
                setTitle('');
                setMessage('');
            }
        } catch (error) {
            setResult({ error: 'Failed to broadcast' });
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="page-content">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Broadcast Announcements</h1>
                    <p className="page-subtitle">Send notifications to all active users</p>
                </div>
            </div>

            <div className="card" style={{ maxWidth: '640px' }}>
                <div className="input-group">
                    <label>Notification Type</label>
                    <select className="select" value={type} onChange={e => setType(e.target.value)}>
                        <option value="announcement">📢 Announcement</option>
                        <option value="info">ℹ️ Information</option>
                        <option value="warning">⚠️ Warning</option>
                        <option value="alert">🚨 Alert</option>
                    </select>
                </div>

                <div className="input-group">
                    <label>Title</label>
                    <input className="input" placeholder="Notification title" value={title} onChange={e => setTitle(e.target.value)} />
                </div>

                <div className="input-group">
                    <label>Message</label>
                    <textarea className="textarea" placeholder="Write your announcement..." value={message}
                        onChange={e => setMessage(e.target.value)} style={{ minHeight: '160px' }} />
                </div>

                <button className="btn btn-primary" onClick={handleBroadcast} disabled={sending || !title.trim() || !message.trim()}>
                    {sending ? '📡 Broadcasting...' : '📢 Broadcast to All Users'}
                </button>

                {result && (
                    <div style={{
                        marginTop: '16px', padding: '12px 16px', borderRadius: '8px',
                        background: result.success ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                        color: result.success ? 'var(--status-green)' : 'var(--status-red)',
                        fontSize: '0.88rem',
                    }}>
                        {result.success ? `✅ Broadcast sent to ${result.count} users` : `❌ ${result.error}`}
                    </div>
                )}
            </div>
        </div>
    );
}
