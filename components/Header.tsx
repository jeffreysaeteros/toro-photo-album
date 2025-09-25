'use client';
import Link from 'next/link';
import { auth, provider } from '../lib/firestore';
import { signInWithPopup, signOut } from 'firebase/auth';
import { useAuthState } from 'react-firebase-hooks/auth';

export default function Header() {
    const [user, loading] = useAuthState(auth);

    return (
        <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-6">
                <Link href="/" className="text-2xl font-semibold">Wedding Photos</Link>
            </div>
        </header>
    );


}
