'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterRedirectPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/auth/login?mode=register');
    }, [router]);

    return (
        <div className="auth-page">
            <p>Opening sign up...</p>
        </div>
    );
}
