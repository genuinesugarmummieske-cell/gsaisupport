'use client';
import { useEffect, useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

type AuthMode = 'login' | 'signup' | 'reset';
type ResetStep = 'request' | 'confirm';

const TRUST_POINTS = [
    'Official GS AI support for both Genuine Sugar Mummies websites',
    'Guidance from Admin Mary G services, safety rules, and app links',
    'Conversation memory for saved accounts',
];

export default function LoginPage() {
    const [mode, setMode] = useState<AuthMode>('login');
    const [resetStep, setResetStep] = useState<ResetStep>('request');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get('registered') === 'true') {
            setNotice('Account created. Sign in to continue with GS AI.');
        }
        if (params.get('mode') === 'register') setMode('signup');
    }, []);

    const clearFeedback = () => {
        setError('');
        setNotice('');
    };

    const handleLogin = async () => {
        const result = await signIn('credentials', { email, password, redirect: false });
        if (result?.error) {
            setError('Invalid email or password. Try again or reset your password.');
            return;
        }
        router.push('/');
    };

    const handleSignup = async () => {
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
            setError(data.error || 'Registration failed.');
            return;
        }
        setMode('login');
        setNotice('Account created. Sign in to continue.');
        setPassword('');
    };

    const handleResetRequest = async () => {
        const res = await fetch('/api/auth/reset', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mode: 'request', email }),
        });
        const data = await res.json();
        if (!res.ok) {
            setError(data.error || 'Could not send reset code.');
            return;
        }
        setResetStep('confirm');
        setNotice(data.message || 'Reset code sent. Check your inbox.');
    };

    const handleResetConfirm = async () => {
        const res = await fetch('/api/auth/reset', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mode: 'confirm', email, code, password }),
        });
        const data = await res.json();
        if (!res.ok) {
            setError(data.error || 'Password reset failed.');
            return;
        }
        setMode('login');
        setResetStep('request');
        setCode('');
        setPassword('');
        setNotice(data.message || 'Password reset successful.');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearFeedback();
        setLoading(true);
        try {
            if (mode === 'login') await handleLogin();
            if (mode === 'signup') await handleSignup();
            if (mode === 'reset' && resetStep === 'request') await handleResetRequest();
            if (mode === 'reset' && resetStep === 'confirm') await handleResetConfirm();
        } catch {
            setError('Something went wrong. Please try again or contact Admin Mary G.');
        } finally {
            setLoading(false);
        }
    };

    const title = mode === 'login' ? 'Welcome back' : mode === 'signup' ? 'Create GS AI account' : 'Reset password';
    const subtitle = mode === 'login'
        ? 'Sign in to continue your saved conversations.'
        : mode === 'signup'
            ? 'Join the official GS AI support assistant.'
            : resetStep === 'request'
                ? 'Enter your email and receive a secure reset code.'
                : 'Enter the code from your email and choose a new password.';

    return (
        <div className="auth-page gs-auth-page">
            <div className="auth-shell">
                <section className="auth-story">
                    <img className="gs-auth-icon" src="/icon-512.png" alt="GS AI" />
                    <p className="auth-kicker">Genuine Sugar Mummies AI</p>
                    <h1>Official support intelligence for Admin Mary G.</h1>
                    <p>
                        GS AI helps users understand packages, safe connections, profile improvement,
                        website pages, app downloads, and trusted support routes.
                    </p>
                    <div className="auth-trust-list">
                        {TRUST_POINTS.map(point => (
                            <div key={point} className="auth-trust-item">
                                <span />
                                {point}
                            </div>
                        ))}
                    </div>
                    <div className="auth-site-links">
                        <a href="https://genuinesugarmummies.co.ke" target="_blank">Kenya website</a>
                        <a href="https://genuinesugarmummies.com" target="_blank">Global website</a>
                        <a href="https://genuinesugarmummies.co.ke/base-release.apk" target="_blank">Download app</a>
                    </div>
                </section>

                <section className="auth-card auth-card-elevated">
                    <div className="auth-logo">
                        <img className="gs-auth-icon small" src="/icon-512.png" alt="GS AI" />
                        <h1>{title}</h1>
                        <p>{subtitle}</p>
                    </div>

                    <div className="auth-tabs">
                        <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); clearFeedback(); }}>Sign in</button>
                        <button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); clearFeedback(); }}>Sign up</button>
                        <button type="button" className={mode === 'reset' ? 'active' : ''} onClick={() => { setMode('reset'); clearFeedback(); }}>Reset</button>
                    </div>

                    {notice && <div className="auth-notice">{notice}</div>}
                    {error && <div className="auth-error">{error}</div>}

                    <form className="auth-form" onSubmit={handleSubmit}>
                        {mode === 'signup' && (
                            <div className="form-group">
                                <label htmlFor="name">Full name</label>
                                <input id="name" className="form-input" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" required />
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="email">Email address</label>
                            <input id="email" className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
                        </div>

                        {mode !== 'reset' || resetStep === 'confirm' ? (
                            <div className="form-group">
                                <label htmlFor="password">{mode === 'reset' ? 'New password' : 'Password'}</label>
                                <input id="password" className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder={mode === 'reset' ? 'Create a new password' : 'Enter your password'} required minLength={mode === 'login' ? undefined : 8} />
                            </div>
                        ) : null}

                        {mode === 'reset' && resetStep === 'confirm' && (
                            <div className="form-group">
                                <label htmlFor="code">Reset code</label>
                                <input id="code" className="form-input" inputMode="numeric" value={code} onChange={e => setCode(e.target.value)} placeholder="6-digit code" required />
                            </div>
                        )}

                        <button className="auth-btn" type="submit" disabled={loading}>
                            {loading
                                ? 'Please wait...'
                                : mode === 'login'
                                    ? 'Sign in'
                                    : mode === 'signup'
                                        ? 'Create account'
                                        : resetStep === 'request'
                                            ? 'Send reset code'
                                            : 'Reset password'}
                        </button>
                    </form>

                    {mode === 'reset' && resetStep === 'confirm' && (
                        <button type="button" className="auth-text-btn" onClick={() => setResetStep('request')}>
                            Send another code
                        </button>
                    )}

                    <div className="auth-link">
                        Need human help? <a href="https://genuinesugarmummies.co.ke/contact-us" target="_blank">Contact Admin Mary G</a>
                    </div>
                </section>
            </div>
        </div>
    );
}
