'use client';
import { useEffect, useState } from 'react';

export default function AdminMemoryPage() {
    const [memories, setMemories] = useState<any[]>([]);
    const [filter, setFilter] = useState('ALL');
    const [showCreate, setShowCreate] = useState(false);
    const [newMemory, setNewMemory] = useState({ key: '', value: '', type: 'ADMIN' });
    const [loading, setLoading] = useState(true);

    const fetchMemories = async () => {
        const url = filter === 'ALL' ? '/api/memory' : `/api/memory?type=${filter}`;
        const res = await fetch(url);
        const data = await res.json();
        setMemories(Array.isArray(data) ? data : []);
        setLoading(false);
    };

    useEffect(() => { fetchMemories(); }, [filter]);

    const handleCreate = async () => {
        await fetch('/api/memory', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newMemory),
        });
        setShowCreate(false);
        setNewMemory({ key: '', value: '', type: 'ADMIN' });
        fetchMemories();
    };

    const handleDelete = async (id: string) => {
        await fetch(`/api/memory?id=${id}`, { method: 'DELETE' });
        fetchMemories();
    };

    return (
        <div className="page-content">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Memory System</h1>
                    <p className="page-subtitle">Manage AI memory entries — User, Admin & System</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
                    ➕ Add Memory
                </button>
            </div>

            {/* Filter Tabs */}
            <div className="tabs">
                {['ALL', 'ADMIN', 'USER', 'SYSTEM'].map(t => (
                    <button key={t} className={`tab ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>
                        {t === 'ALL' ? '📋 All' : t === 'ADMIN' ? '👑 Admin' : t === 'USER' ? '👤 User' : '⚙️ System'}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="empty-state"><div className="loading-spinner"></div></div>
            ) : memories.length === 0 ? (
                <div className="empty-state">
                    <div className="icon">🧠</div>
                    <h3>No memories found</h3>
                    <p>Add new memories using the button above</p>
                </div>
            ) : (
                <div className="grid grid-2">
                    {memories.map((mem: any) => (
                        <div className="card" key={mem.id}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <span style={{
                                    padding: '2px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600,
                                    background: mem.type === 'ADMIN' ? 'var(--gold-glow)' : mem.type === 'USER' ? 'rgba(37, 99, 235, 0.15)' : 'rgba(107, 114, 128, 0.15)',
                                    color: mem.type === 'ADMIN' ? 'var(--gold-primary)' : mem.type === 'USER' ? 'var(--royal-blue-light)' : 'var(--text-secondary)',
                                }}>
                                    {mem.type}
                                </span>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(mem.id)}>🗑️</button>
                            </div>
                            <div style={{ fontWeight: 600, fontSize: '0.92rem', marginBottom: '6px', color: 'var(--text-primary)' }}>
                                {mem.key}
                            </div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{mem.value}</div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                <span>{mem.user?.name || 'System'}</span>
                                <span>{new Date(mem.timestamp).toLocaleString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create Modal */}
            {showCreate && (
                <div className="modal-overlay" onClick={() => setShowCreate(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <h2 className="modal-title">Add New Memory</h2>
                        <div className="input-group">
                            <label>Type</label>
                            <select className="select" value={newMemory.type} onChange={e => setNewMemory({ ...newMemory, type: e.target.value })}>
                                <option value="ADMIN">Admin</option>
                                <option value="USER">User</option>
                                <option value="SYSTEM">System</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Key</label>
                            <input className="input" placeholder="Memory key/label" value={newMemory.key}
                                onChange={e => setNewMemory({ ...newMemory, key: e.target.value })} />
                        </div>
                        <div className="input-group">
                            <label>Value</label>
                            <textarea className="textarea" placeholder="Memory content..." value={newMemory.value}
                                onChange={e => setNewMemory({ ...newMemory, value: e.target.value })} />
                        </div>
                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                            <button className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
                            <button className="btn btn-primary" onClick={handleCreate}>Save Memory</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
