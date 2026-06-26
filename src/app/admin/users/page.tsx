'use client';
import { useEffect, useState } from 'react';

export default function AdminUsersPage() {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const res = await fetch('/api/users');
            const data = await res.json();
            setUsers(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleAction = async (userId: string, action: string) => {
        try {
            await fetch('/api/users', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, action }),
            });
            fetchUsers();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handlePlanChange = async (userId: string, aiPlan: string) => {
        try {
            await fetch('/api/users', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, action: 'setAiPlan', aiPlan, days: aiPlan === 'FREE' ? null : 30 }),
            });
            fetchUsers();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const getTrustColor = (score: number) => {
        if (score >= 60) return 'high';
        if (score >= 30) return 'medium';
        return 'low';
    };

    return (
        <div className="page-content">
            <div className="page-header">
                <div>
                    <h1 className="page-title">User Management</h1>
                    <p className="page-subtitle">{users.length} total users</p>
                </div>
            </div>

            {loading ? (
                <div className="empty-state">
                    <div className="loading-spinner" style={{ width: '40px', height: '40px' }}></div>
                </div>
            ) : users.length === 0 ? (
                <div className="empty-state">
                    <div className="icon">👥</div>
                    <h3>No users yet</h3>
                    <p>Users will appear here when they register</p>
                </div>
            ) : (
                <div className="card" style={{ padding: 0 }}>
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Role</th>
                                    <th>Trust Score</th>
                                    <th>Status</th>
                                    <th>AI Package</th>
                                    <th>Conversations</th>
                                    <th>Joined</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user: any) => (
                                    <tr key={user.id}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div className="avatar">{user.name?.charAt(0)?.toUpperCase()}</div>
                                                <div>
                                                    <div style={{ fontWeight: 500 }}>{user.name}</div>
                                                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span style={{
                                                padding: '2px 10px',
                                                borderRadius: '12px',
                                                fontSize: '0.75rem',
                                                fontWeight: 600,
                                                background: user.role === 'ADMIN' ? 'var(--gold-glow)' : 'var(--bg-input)',
                                                color: user.role === 'ADMIN' ? 'var(--gold-primary)' : 'var(--text-secondary)',
                                            }}>
                                                {user.role === 'ADMIN' ? '👑 ADMIN' : 'MEMBER'}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <div className="trust-bar">
                                                    <div className={`trust-bar-fill ${getTrustColor(user.trustScore)}`} style={{ width: `${user.trustScore}%` }}></div>
                                                </div>
                                                <span style={{ fontSize: '0.82rem' }}>{user.trustScore}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`status-badge ${user.status === 'ACTIVE' ? 'green' : 'red'}`}>
                                                <span className={`status-dot ${user.status === 'ACTIVE' ? 'green' : 'red'}`}></span>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'grid', gap: '6px', minWidth: '150px' }}>
                                                <select
                                                    className="form-input"
                                                    value={user.aiPlan || 'FREE'}
                                                    onChange={(e) => handlePlanChange(user.id, e.target.value)}
                                                    disabled={user.role === 'ADMIN'}
                                                    style={{ padding: '6px 8px', fontSize: '0.82rem' }}
                                                >
                                                    <option value="FREE">FREE</option>
                                                    <option value="PRO">PRO - GS 5.1</option>
                                                    <option value="ULTRA">ULTRA - GS 5.2</option>
                                                </select>
                                                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                                    {user.aiPlanExpiresAt ? `Until ${new Date(user.aiPlanExpiresAt).toLocaleDateString()}` : 'No expiry'}
                                                </span>
                                            </div>
                                        </td>
                                        <td>{user._count?.conversations || 0}</td>
                                        <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                        <td>
                                            {user.role !== 'ADMIN' && (
                                                <div style={{ display: 'flex', gap: '6px' }}>
                                                    {user.status === 'ACTIVE' ? (
                                                        <button className="btn btn-danger btn-sm" onClick={() => handleAction(user.id, 'suspend')}>
                                                            Suspend
                                                        </button>
                                                    ) : (
                                                        <button className="btn btn-primary btn-sm" onClick={() => handleAction(user.id, 'activate')}>
                                                            Activate
                                                        </button>
                                                    )}
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
