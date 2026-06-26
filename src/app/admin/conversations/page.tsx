'use client';
import { useEffect, useState } from 'react';

export default function AdminConversationsPage() {
    const [conversations, setConversations] = useState<any[]>([]);
    const [selected, setSelected] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/conversations')
            .then(r => r.json())
            .then(data => { setConversations(Array.isArray(data) ? data : []); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const viewConversation = async (id: string) => {
        const res = await fetch(`/api/conversations?id=${id}`);
        const data = await res.json();
        setSelected(data);
    };

    return (
        <div className="page-content">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Conversations</h1>
                    <p className="page-subtitle">View all user conversations with the AI</p>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '24px', height: 'calc(100vh - 200px)' }}>
                {/* Conversations list */}
                <div className="card" style={{ width: '380px', overflow: 'auto', flexShrink: 0 }}>
                    {loading ? (
                        <div className="empty-state"><div className="loading-spinner"></div></div>
                    ) : conversations.length === 0 ? (
                        <div className="empty-state">
                            <div className="icon">💬</div>
                            <h3>No conversations yet</h3>
                        </div>
                    ) : (
                        conversations.map((conv: any) => (
                            <div
                                key={conv.id}
                                onClick={() => viewConversation(conv.id)}
                                style={{
                                    padding: '14px 16px',
                                    borderBottom: '1px solid var(--border-color)',
                                    cursor: 'pointer',
                                    background: selected?.id === conv.id ? 'var(--gold-glow)' : 'transparent',
                                    transition: 'var(--transition)',
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                                    <div className="avatar" style={{ width: '28px', height: '28px', fontSize: '0.7rem' }}>
                                        {conv.user?.name?.charAt(0)?.toUpperCase() || '?'}
                                    </div>
                                    <div style={{ fontWeight: 500, fontSize: '0.88rem' }}>{conv.user?.name || 'Unknown'}</div>
                                </div>
                                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                                    {conv.title}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                    <span>{conv._count?.messages || 0} messages</span>
                                    <span>{new Date(conv.updatedAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Message viewer */}
                <div className="card" style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
                    {selected ? (
                        <>
                            <div style={{ padding: '0 0 16px', borderBottom: '1px solid var(--border-color)', marginBottom: '16px' }}>
                                <h3 style={{ fontFamily: 'var(--font-royal)', color: 'var(--gold-primary)' }}>{selected.title}</h3>
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                    {selected.user?.name} ({selected.user?.email}) · {selected.messages?.length || 0} messages
                                </div>
                            </div>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {selected.messages?.map((msg: any) => (
                                    <div key={msg.id} className={`message ${msg.role}`}>
                                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 600 }}>
                                            {msg.role === 'user' ? '👤 User' : '👑 AI'}
                                        </div>
                                        {msg.content}
                                        <div className="message-time">{new Date(msg.timestamp).toLocaleString()}</div>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="empty-state">
                            <div className="icon">💬</div>
                            <h3>Select a conversation</h3>
                            <p>Click a conversation from the left to view messages</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
