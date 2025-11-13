"use client";
import { getFirebase } from '@/lib/firebase';
import { signInWithPopup, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { useEffect, useState } from 'react';

export function AuthButton() {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const fb = getFirebase();
    if (!fb) return;
    const { auth } = fb;
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  const fb = getFirebase();
  if (!fb || !fb.app?.options?.apiKey) {
    return <span className="text-xs text-white/50">Demo mode</span>;
  }

  if (!user) {
    return (
      <button
        onClick={() => fb && signInWithPopup(fb.auth, fb.googleProvider)}
        className="btn-secondary"
      >Sign in</button>
    );
  }
  return (
    <button onClick={() => fb && signOut(fb.auth)} className="btn-secondary">
      Sign out
    </button>
  );
}
