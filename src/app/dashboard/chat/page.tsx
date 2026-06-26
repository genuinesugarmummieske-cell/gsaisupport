'use client';
import { useState, useRef, useEffect } from 'react';

export default function UserChatPage() {
    const [messages, setMessages] = useState<{ role: string; content: string; timestamp: Date }[]>([
        { role: 'assistant', content: '👑 Welcome to Genuine Sugar Mummies. I am GS AI — your trusted Royal Digital Intelligence assistant.\n\nHow can I help you today? I can assist with:\n• Profile guidance\n• Safety tips\n• Platform questions\n• Connection advice', timestamp: new Date() },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [conversationId, setConversationId] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim() || loading) return;
        const userMsg = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMsg, timestamp: new Date() }]);
        setLoading(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg, conversationId }),
            });
            const data = await res.json();
            if (data.conversationId) setConversationId(data.conversationId);
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: data.flagged ? `⚠️ ${data.response}` : data.response,
                timestamp: new Date(),
            }]);
        } catch {
            setMessages(prev => [...prev, { role: 'assistant', content: '⚠️ Connection issue. Please try again.', timestamp: new Date() }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chat-container">
            <div className="chat-messages">
                {messages.map((msg, i) => (
                    <div key={i} className={`message ${msg.role}`}>
                        {msg.role === 'assistant' && (
                            <div style={{ fontSize: '0.72rem', color: 'var(--gold-primary)', marginBottom: '6px', fontWeight: 600 }}>
                                👑 GS AI
                            </div>
                        )}
                        <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
                        <div className="message-time">{msg.timestamp.toLocaleTimeString()}</div>
                    </div>
                ))}
                {loading && (
                    <div className="typing-indicator">
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area">
                <div className="chat-input-wrapper">
                    <textarea
                        className="chat-input"
                        placeholder="Type your message..."
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                        rows={1}
                    />
                    <button className="chat-send-btn" onClick={sendMessage} disabled={loading || !input.trim()}>
                        ➤
                    </button>
                </div>
            </div>
        </div>
    );
}
