import type { Metadata, Viewport } from 'next';
import './globals.css';
import Providers from './providers';

export const metadata: Metadata = {
    title: 'GS AI — Sugar Dating Intelligence',
    description: 'GS AI is the world\'s first independent artificial intelligence dedicated to sugar mummy and sugar daddy dating intelligence. Powered by genuinesugarmummies.com.',
    keywords: ['GS AI', 'sugar mummies', 'sugar daddies', 'AI', 'dating intelligence', 'genuinesugarmummies'],
    manifest: '/manifest.json',
    icons: {
        icon: '/icon-512.png',
        apple: '/icon-512.png',
    },
    appleWebApp: {
        capable: true,
        statusBarStyle: 'black-translucent',
        title: 'GS AI',
    },
};

export const viewport: Viewport = {
    themeColor: '#10a37f',
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
