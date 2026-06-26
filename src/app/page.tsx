'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    intent?: string;
    confidence?: number;
    processingTime?: number;
    model?: string;
}

interface Conversation {
    id: string;
    title: string;
    messages: Message[];
}

interface AIModel {
    id: string;
    name: string;
    description: string;
    free: boolean;
    badge?: string;
}

const AI_MODELS: AIModel[] = [
    { id: 'owner-4.1', name: 'Owner 4.1', description: 'Fast official answers for GS support', free: true },
    { id: 'mary-g-4.0', name: 'Mary G 4.0', description: 'Warm guidance for connections, safety, and packages', free: true },
    { id: 'gs-5.1', name: 'GS 5.1', description: 'Advanced profile, scam, and connection planning', free: false, badge: 'PRO' },
    { id: 'gs-5.2', name: 'GS 5.2', description: 'Most powerful — premium reasoning & tools', free: false, badge: 'ULTRA' },
];

export default function ChatPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [activeConv, setActiveConv] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isStreaming, setIsStreaming] = useState(false);
    const [streamingText, setStreamingText] = useState('');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [fileContent, setFileContent] = useState<string>('');
    const [selectedModel, setSelectedModel] = useState('owner-4.1');
    const [showModelPicker, setShowModelPicker] = useState(false);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [upgradeModel, setUpgradeModel] = useState<AIModel | null>(null);

    useEffect(() => {
        if (status === 'unauthenticated') router.push('/auth/login');
    }, [status, router]);

    // Load conversations from database on mount
    useEffect(() => {
        if (status === 'authenticated') {
            fetch('/api/conversations')
                .then(r => r.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        setConversations(data.map((c: any) => ({
                            id: c.id,
                            title: c.title || 'New conversation',
                            messages: [],
                        })));
                    }
                })
                .catch(() => { });
        }
    }, [status]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, streamingText]);

    // Auto-resize textarea
    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setInput(e.target.value);
        e.target.style.height = 'auto';
        e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px';
    };

    // Simulate streaming
    const streamText = useCallback(async (fullText: string) => {
        setIsStreaming(true);
        setStreamingText('');
        const words = fullText.split(' ');
        for (let i = 0; i < words.length; i++) {
            await new Promise(r => setTimeout(r, 15 + Math.random() * 20));
            setStreamingText(prev => prev + (i > 0 ? ' ' : '') + words[i]);
        }
        setIsStreaming(false);
        setStreamingText('');
        return fullText;
    }, []);

    const sendMessage = async () => {
        if (!input.trim() && !uploadedFile) return;
        if (isStreaming) return;

        const displayContent = uploadedFile ? `Attachment: ${uploadedFile.name}\n${input}` : input;
        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: displayContent,
            timestamp: new Date(),
        };

        const newMessages = [...messages, userMsg];
        setMessages(newMessages);
        const currentInput = input;
        const currentFileContent = fileContent;
        const currentFileName = uploadedFile?.name || '';
        setInput('');
        setUploadedFile(null);
        setFileContent('');
        if (inputRef.current) inputRef.current.style.height = 'auto';

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: currentInput,
                    conversationId: activeConv || undefined,
                    fileContent: currentFileContent || undefined,
                    fileName: currentFileName || undefined,
                    model: selectedModel,
                }),
            });

            const data = await res.json();
            const fullText = data.response || data.message || 'I apologize, I could not process that request.';
            if (data.metadata?.upgradeRequired) {
                const model = AI_MODELS.find(m => m.id === data.metadata.model);
                if (model) {
                    setUpgradeModel(model);
                    setShowUpgradeModal(true);
                }
            }

            // Stream the response
            await streamText(fullText);

            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: fullText,
                timestamp: new Date(),
                model: selectedModel,
            };

            setMessages(prev => [...prev, aiMsg]);

            // Set active conversation from API response (DB-created)
            if (data.conversationId && !activeConv) {
                setActiveConv(data.conversationId);
                const title = currentInput.slice(0, 40) + (currentInput.length > 40 ? '...' : '');
                setConversations(prev => [{ id: data.conversationId, title, messages: [] }, ...prev]);
            }
        } catch {
            const errMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: 'I encountered an error. Please try again.',
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, errMsg]);
            setIsStreaming(false);
            setStreamingText('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const newChat = () => {
        setActiveConv(null);
        setMessages([]);
        setStreamingText('');
        setSidebarOpen(false);
    };

    const loadConversation = async (conv: Conversation) => {
        setActiveConv(conv.id);
        setSidebarOpen(false);
        try {
            const res = await fetch(`/api/conversations?id=${conv.id}`);
            const data = await res.json();
            if (data.messages) {
                setMessages(data.messages.map((m: any) => ({
                    id: m.id,
                    role: m.role as 'user' | 'assistant',
                    content: m.content,
                    timestamp: new Date(m.timestamp),
                })));
            }
        } catch {
            setMessages([]);
        }
    };

    const deleteConversation = async (convId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            await fetch(`/api/conversations?id=${convId}`, { method: 'DELETE' });
            setConversations(prev => prev.filter(c => c.id !== convId));
            if (activeConv === convId) {
                setActiveConv(null);
                setMessages([]);
            }
        } catch { }
    };

    const copyMessage = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const regenerate = async () => {
        if (messages.length < 2) return;
        const lastUserMsg = [...messages].reverse().find(m => m.role === 'user');
        if (!lastUserMsg) return;
        // Remove last AI message and resend
        setMessages(prev => prev.slice(0, -1));
        setInput(lastUserMsg.content);
    };

    const renderMarkdown = (text: string) => {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
            .replace(/^#{3}\s+(.+)$/gm, '<h3 style="font-size:16px;font-weight:600;margin:16px 0 8px">$1</h3>')
            .replace(/^#{2}\s+(.+)$/gm, '<h2 style="font-size:18px;font-weight:600;margin:16px 0 8px">$1</h2>')
            .replace(/^#{1}\s+(.+)$/gm, '<h1 style="font-size:20px;font-weight:700;margin:16px 0 8px">$1</h1>')
            .replace(/^>\s+(.+)$/gm, '<blockquote>$1</blockquote>')
            .replace(/^• (.+)$/gm, '<li>$1</li>')
            .replace(/^- (.+)$/gm, '<li>$1</li>')
            .replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>')
            .replace(/(<li>[\s\S]*<\/li>)/, '<ul style="margin:8px 0;padding-left:20px">$1</ul>')
            .replace(/\n{2,}/g, '</p><p>')
            .replace(/\n/g, '<br/>')
            .replace(/^(.+)$/gm, (match) => {
                if (match.startsWith('<')) return match;
                return match;
            });
    };

    const suggestions = [
        'Take me through getting a sugar mummy safely',
        'Show official GS app download links',
        'How do I avoid fake sugar dating pages?',
        'Which package should I choose?',
        'Contact Admin Mary G urgently',
        'Improve my dating profile bio',
    ];

    if (status === 'loading') return <div className="auth-page"><p>Loading...</p></div>;
    if (!session) return null;

    const userName = session.user?.name || 'User';
    const userInitial = userName.charAt(0).toUpperCase();

    return (
        <div className="app-layout">
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
            )}

            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="sidebar-logo">
                        <span className="gs-mini-logo">GS</span>
                        GS AI
                    </div>
                </div>

                <button className="new-chat-btn" onClick={newChat}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m-7-7h14" /></svg>
                    New chat
                </button>

                <nav className="sidebar-nav">
                    <button className="sidebar-nav-item" onClick={() => { router.push('/settings'); setSidebarOpen(false); }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" /></svg>
                        Settings
                    </button>
                </nav>

                <div className="sidebar-conversations">
                    {conversations.length > 0 && (
                        <>
                            <div className="sidebar-section-label">Recent</div>
                            {conversations.map(conv => (
                                <div key={conv.id} style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                    <button
                                        className={`conversation-item ${activeConv === conv.id ? 'active' : ''}`}
                                        onClick={() => loadConversation(conv)}
                                        style={{ flex: 1 }}
                                    >
                                        {conv.title}
                                    </button>
                                    <button
                                        onClick={(e) => deleteConversation(conv.id, e)}
                                        title="Delete conversation"
                                        style={{
                                            position: 'absolute', right: '4px', background: 'none', border: 'none',
                                            color: 'var(--text-tertiary)', cursor: 'pointer', padding: '4px',
                                            opacity: 0.5, borderRadius: '4px', display: 'flex',
                                        }}
                                        onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = '1'; (e.target as HTMLElement).style.color = '#ef4444'; }}
                                        onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = '0.5'; (e.target as HTMLElement).style.color = 'var(--text-tertiary)'; }}
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '14px', height: '14px' }}><path d="M3 6h18" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /></svg>
                                    </button>
                                </div>
                            ))}
                        </>
                    )}
                </div>

                <div className="sidebar-footer">
                    <button className="sidebar-footer-btn" onClick={() => signOut({ callbackUrl: '/auth/login' })}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16,17 21,12 16,7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                        Log out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                {/* Header */}
                <div className="chat-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
                        </button>
                        {/* Model Selector Dropdown */}
                        <div style={{ position: 'relative' }}>
                            <button
                                className="chat-header-title"
                                onClick={() => setShowModelPicker(!showModelPicker)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', borderRadius: '8px' }}
                            >
                                {AI_MODELS.find(m => m.id === selectedModel)?.name || 'GS AI'}
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '14px', height: '14px' }}><polyline points="6,9 12,15 18,9" /></svg>
                            </button>
                            {showModelPicker && (
                                <div className="model-picker-dropdown" style={{
                                    position: 'absolute', top: '100%', left: 0, marginTop: '4px',
                                    background: 'var(--bg-sidebar)', border: '1px solid var(--border-default)',
                                    borderRadius: 'var(--radius-md)', padding: '8px', minWidth: '280px',
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)', zIndex: 100
                                }}>
                                    <div style={{ padding: '8px 12px', fontSize: '12px', color: 'var(--text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Select Model</div>
                                    {AI_MODELS.map(model => (
                                        <button
                                            key={model.id}
                                            onClick={() => {
                                                setSelectedModel(model.id);
                                                setShowModelPicker(false);
                                            }}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: '12px', width: '100%',
                                                padding: '10px 12px', background: selectedModel === model.id ? 'var(--bg-hover)' : 'none',
                                                border: 'none', borderRadius: '8px', cursor: 'pointer', textAlign: 'left',
                                                color: 'var(--text-primary)', transition: 'background 0.15s'
                                            }}
                                        >
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: 500 }}>
                                                    {model.name}
                                                    {model.badge && (
                                                        <span style={{
                                                            fontSize: '10px', padding: '1px 6px', borderRadius: '4px',
                                                            background: model.badge === 'ULTRA' ? 'linear-gradient(135deg, #8b5cf6, #ec4899)' : 'linear-gradient(135deg, #10a37f, #3b82f6)',
                                                            color: '#fff', fontWeight: 600
                                                        }}>{model.badge}</span>
                                                    )}
                                                    {!model.free && (
                                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '14px', height: '14px', color: 'var(--text-tertiary)' }}>
                                                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
                                                        </svg>
                                                    )}
                                                </div>
                                                <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '2px' }}>{model.description}</div>
                                            </div>
                                            {selectedModel === model.id && (
                                                <svg viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" style={{ width: '16px', height: '16px' }}><polyline points="20,6 9,17 4,12" /></svg>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="chat-header-actions">
                        <button className="header-btn" onClick={newChat} title="New chat">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m-7-7h14" /></svg>
                        </button>
                        <div className="user-avatar">{userInitial}</div>
                    </div>
                </div>

                {/* Upgrade Modal */}
                {showUpgradeModal && upgradeModel && (
                    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }} onClick={() => setShowUpgradeModal(false)}>
                        <div style={{ background: 'var(--bg-sidebar)', borderRadius: 'var(--radius-md)', padding: '32px', maxWidth: '420px', width: '90%', boxShadow: '0 16px 48px rgba(0,0,0,0.3)' }} onClick={e => e.stopPropagation()}>
                            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="1.5" style={{ width: '48px', height: '48px' }}><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
                                </div>
                                <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>Unlock {upgradeModel.name}</h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
                                    This model is controlled by Admin Mary G packages. Pay through the official website,
                                    then admin can activate the model for your saved account.
                                </p>
                            </div>
                            <div style={{ background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)', padding: '16px', marginBottom: '24px' }}>
                                <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>What you get with {upgradeModel.badge}:</div>
                                <ul style={{ fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '16px', margin: 0 }}>
                                    <li style={{ margin: '4px 0' }}>Deeper connection planning</li>
                                    <li style={{ margin: '4px 0' }}>Profile and first-message coaching</li>
                                    <li style={{ margin: '4px 0' }}>Scam review and safety strategy</li>
                                    <li style={{ margin: '4px 0' }}>Saved conversation guidance</li>
                                    <li style={{ margin: '4px 0' }}>Official GS links and app download support</li>
                                </ul>
                            </div>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button onClick={() => setShowUpgradeModal(false)} style={{ flex: 1, padding: '12px', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', background: 'none', color: 'var(--text-primary)', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>Maybe later</button>
                                <button onClick={() => { window.open('https://genuinesugarmummies.co.ke/pricing', '_blank'); setShowUpgradeModal(false); }} style={{ flex: 1, padding: '12px', border: 'none', borderRadius: 'var(--radius-sm)', background: 'var(--green)', color: '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>View Packages</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Messages */}
                <div className="messages-container">
                    <div className="messages-inner">
                        {messages.length === 0 && !isStreaming ? (
                            <div className="welcome-screen">
                                <div className="welcome-mark">GS</div>
                                <h1 className="welcome-title">How can GS AI help today?</h1>
                                <p className="welcome-subtitle">Ask about safe connections, Admin Mary G support, official GS websites, packages, profile advice, or the dating app download.</p>
                                <div className="suggestion-grid">
                                    {suggestions.map((s, i) => (
                                        <button
                                            key={i}
                                            className="suggestion-chip"
                                            onClick={() => {
                                                setInput(s);
                                                setTimeout(() => sendMessage(), 100);
                                            }}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <>
                                {messages.map(msg => (
                                    <div key={msg.id} className={`message-row ${msg.role}`}>
                                        {msg.role === 'assistant' && (
                                            <div className="message-avatar ai">
                                                GS
                                            </div>
                                        )}
                                        <div className={`message-content ${msg.role === 'user' ? 'user-content' : 'ai-content'}`}>
                                            <div dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }} />
                                            {msg.role === 'assistant' && (
                                                <div className="message-actions">
                                                    <button className="msg-action-btn" onClick={() => copyMessage(msg.content, msg.id)} title="Copy">
                                                        {copiedId === msg.id ? (
                                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20,6 9,17 4,12" /></svg>
                                                        ) : (
                                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></svg>
                                                        )}
                                                    </button>
                                                    <button className="msg-action-btn" onClick={regenerate} title="Regenerate">
                                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1,4 1,10 7,10" /><path d="M3.51 15a9 9 0 102.13-9.36L1 10" /></svg>
                                                    </button>
                                                    {msg.processingTime && (
                                                        <span className="badge badge-green" style={{ marginLeft: '4px', fontSize: '10px' }}>
                                                            {msg.processingTime}ms
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}

                                {/* Streaming message */}
                                {isStreaming && streamingText && (
                                    <div className="message-row assistant">
                                        <div className="message-avatar ai">
                                            GS
                                        </div>
                                        <div className="message-content ai-content">
                                            <div dangerouslySetInnerHTML={{ __html: renderMarkdown(streamingText) }} />
                                            <span className="streaming-cursor" />
                                        </div>
                                    </div>
                                )}

                                {/* Typing indicator before streaming starts */}
                                {isStreaming && !streamingText && (
                                    <div className="message-row assistant">
                                        <div className="message-avatar ai">
                                            GS
                                        </div>
                                        <div className="typing-indicator">
                                            <div className="typing-dots">
                                                <span /><span /><span />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Input Area */}
                <div className="input-area">
                    {isStreaming && (
                        <button className="stop-btn" onClick={() => { setIsStreaming(false); }}>
                            <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2" /></svg>
                            Stop generating
                        </button>
                    )}

                    <div className="input-wrapper">
                        {uploadedFile && (
                            <div className="file-preview">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14,2 14,8 20,8" /></svg>
                                {uploadedFile.name}
                                <button className="file-remove" onClick={() => setUploadedFile(null)}>✕</button>
                            </div>
                        )}
                        <div className="input-box">
                            <button className="upload-btn" onClick={() => fileInputRef.current?.click()} title="Upload file">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                            </button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setUploadedFile(file);
                                        if (file.type.startsWith('image/')) {
                                            setFileContent('');
                                            return;
                                        }
                                        // Read file content for analysis
                                        const reader = new FileReader();
                                        reader.onload = (ev) => {
                                            const text = ev.target?.result as string;
                                            setFileContent(text?.substring(0, 10000) || '');
                                        };
                                        reader.readAsText(file);
                                    }
                                }}
                                accept=".txt,.pdf,.doc,.docx,.csv,.json,.html,.md,.xml,.log,.jpg,.jpeg,.png,.webp,.gif"
                            />
                            <textarea
                                ref={inputRef}
                                className="chat-input"
                                value={input}
                                onChange={handleInputChange}
                                onKeyDown={handleKeyDown}
                                placeholder="Ask GS AI about safe connections, packages, Admin Mary G, or the app"
                                rows={1}
                                disabled={isStreaming}
                            />
                            <button
                                className="send-btn"
                                onClick={sendMessage}
                                disabled={(!input.trim() && !uploadedFile) || isStreaming}
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22,2 15,22 11,13 2,9 22,2" /></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
