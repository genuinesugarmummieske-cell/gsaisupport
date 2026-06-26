'use client';
import { useEffect, useState } from 'react';

export default function AdminKnowledgePage() {
    const [entries, setEntries] = useState<any[]>([]);
    const [filter, setFilter] = useState('');
    const [showCreate, setShowCreate] = useState(false);
    const [form, setForm] = useState({ title: '', content: '', category: 'rules' });
    const [loading, setLoading] = useState(true);

    const fetchEntries = async () => {
        const url = filter ? `/api/knowledge?category=${filter}` : '/api/knowledge';
        const res = await fetch(url);
        const data = await res.json();
        setEntries(Array.isArray(data) ? data : []);
        setLoading(false);
    };

    useEffect(() => { fetchEntries(); }, [filter]);

    const handleCreate = async () => {
        await fetch('/api/knowledge', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });
        setShowCreate(false);
        setForm({ title: '', content: '', category: 'rules' });
        fetchEntries();
    };

    const handleDelete = async (id: string) => {
        await fetch(`/api/knowledge?id=${id}`, { method: 'DELETE' });
        fetchEntries();
    };

    const categoryColors: Record<string, string> = {
        rules: '#d4af37',
        safety: '#ef4444',
        policies: '#2563eb',
        custom: '#7c3aed',
        'best-practices': '#22c55e',
    };

    return (
        <div className="page-content">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Knowledge Base</h1>
                    <p className="page-subtitle">Manage platform knowledge the AI uses for responses</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowCreate(true)}>📚 Add Knowledge</button>
            </div>

            <div className="tabs">
                {['', 'rules', 'safety', 'policies', 'custom', 'best-practices'].map(c => (
                    <button key={c} className={`tab ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
                        {c === '' ? '📋 All' : c.charAt(0).toUpperCase() + c.slice(1).replace('-', ' ')}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="empty-state"><div className="loading-spinner"></div></div>
            ) : (
                <div className="grid grid-2">
                    {entries.map((entry: any) => (
                        <div className="card" key={entry.id}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span style={{
                                    padding: '2px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 600,
                                    background: `${categoryColors[entry.category] || '#666'}20`,
                                    color: categoryColors[entry.category] || '#666',
                                }}>
                                    {entry.category}
                                </span>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>v{entry.version}</span>
                                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(entry.id)}>🗑️</button>
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '8px' }}>{entry.title}</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                {entry.content.length > 200 ? entry.content.substring(0, 200) + '...' : entry.content}
                            </p>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '10px' }}>
                                Updated {new Date(entry.updatedAt).toLocaleDateString()}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showCreate && (
                <div className="modal-overlay" onClick={() => setShowCreate(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <h2 className="modal-title">Add Knowledge Entry</h2>
                        <div className="input-group">
                            <label>Category</label>
                            <select className="select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                                <option value="rules">Rules</option>
                                <option value="safety">Safety</option>
                                <option value="policies">Policies</option>
                                <option value="best-practices">Best Practices</option>
                                <option value="custom">Custom</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Title</label>
                            <input className="input" placeholder="Knowledge title" value={form.title}
                                onChange={e => setForm({ ...form, title: e.target.value })} />
                        </div>
                        <div className="input-group">
                            <label>Content</label>
                            <textarea className="textarea" placeholder="Knowledge content..." value={form.content}
                                onChange={e => setForm({ ...form, content: e.target.value })} style={{ minHeight: '160px' }} />
                        </div>
                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                            <button className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
                            <button className="btn btn-primary" onClick={handleCreate}>Save Knowledge</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
