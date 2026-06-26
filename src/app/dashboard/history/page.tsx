'use client';
import { useEffect, useState } from 'react';

export default function UserHistoryPage() {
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
        setSelected(await res.json());
    };

    return (
        <div className="page-content">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Conversation History</h1>
                    <p className="page-subtitle">Your previous conversations with the AI</p>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '24px', height: 'calc(100vh - 200px)' }}>
                <div className="card" style={{ width: '340px', overflow: 'auto', flexShrink: 0 }}>
                    {loading ? (
                        <div className="empty-state"><div className="loading-spinner"></div></div>
                    ) : conversations.length === 0 ? (
                        <div className="empty-state">
                            <div className="icon">📜</div>
                            <h3>No history yet</h3>
                            <p>Start a conversation to see it here</p>
                        </div>
                    ) : (
                        conversations.map((conv: any) => (
                            <div key={conv.id} onClick={() => viewConversation(conv.id)}
                                style={{
                                    padding: '14px 16px', borderBottom: '1px solid var(--border-color)', cursor: 'pointer',
                                    background: selected?.id === conv.id ? 'var(--gold-glow)' : 'transparent',
                                }}>
                                <div style={{ fontWeight: 500, fontSize: '0.88rem' }}>{conv.title}</div>
                                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                                    {conv._count?.messages || 0} messages · {new Date(conv.updatedAt).toLocaleDateString()}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="card" style={{ flex: 1, overflow: 'auto' }}>
                    {selected ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <h3 style={{ fontFamily: 'var(--font-royal)', color: 'var(--gold-primary)', paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
                                {selected.title}
                            </h3>
                            {selected.messages?.map((msg: any) => (
                                <div key={msg.id} className={`message ${msg.role}`}>
                                    <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
                                    <div className="message-time">{new Date(msg.timestamp).toLocaleString()}</div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="icon">📜</div>
                            <h3>Select a conversation</h3>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
