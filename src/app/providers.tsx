'use client';
import { SessionProvider } from 'next-auth/react';
import { useEffect } from 'react';

export default function Providers({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        // Register service worker for notifications and offline support
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then((registration) => {
                    console.log('[GS AI] Service Worker registered:', registration.scope);
                    // Request notification permission
                    if ('Notification' in window && Notification.permission === 'default') {
                        Notification.requestPermission();
                    }
                })
                .catch((err) => console.log('[GS AI] SW registration failed:', err));
        }

        // Apply saved theme
        const savedTheme = localStorage.getItem('gs-ai-theme');
        if (savedTheme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
        else if (savedTheme === 'light') document.documentElement.setAttribute('data-theme', 'light');
    }, []);

    return <SessionProvider>{children}</SessionProvider>;
}
