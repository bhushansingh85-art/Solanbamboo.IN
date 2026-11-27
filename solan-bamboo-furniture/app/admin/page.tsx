'use client';

import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, firebaseConfigured } from '@/lib/firebase';
import { LockKeyhole, LogOut, ShieldCheck } from 'lucide-react';

export default function Admin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState('');
  const [hindi, setHindi] = useState(false);

  useEffect(() => {
    if (!firebaseConfigured || !auth) return;

    setUser(auth.currentUser);
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!firebaseConfigured || !auth) {
      setError('Firebase is not configured yet.');
      return;
    }

    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      setUser(result.user);
    } catch {
      setError(
        'Sign-in failed. Check the credentials and Firebase Authentication setup.'
      );
    }
  }

  return (
    <section className="admin-page section-pad">
      <div className="admin-card">
        <div className="admin-topline">
          <div className="admin-icon">
            <ShieldCheck />
          </div>
          <button
            type="button"
            className="language-toggle"
            onClick={() => setHindi(!hindi)}
          >
            {hindi ? 'English' : 'हिन्दी'}
          </button>
        </div>

        <p className="eyebrow">
          <span /> SECURE ADMIN AREA
        </p>

        <h1>
          {hindi ? 'वेबसाइट प्रशासन' : 'Website'}{' '}
          <em>{hindi ? 'Admin' : '管理 / Admin'}</em>
        </h1>

        {!firebaseConfigured ? (
          <div className="setup-alert">
            {hindi
              ? 'Firebase अभी सेट नहीं है। '
              : 'Firebase is not configured yet. Copy '}
            <code>.env.example</code> to <code>.env.local</code> and add your
            Firebase project settings.
          </div>
        ) : user ? (
          <>
            <p>Signed in as {user.email}</p>
            <p className="admin-muted">
              Your secure admin entry point is ready. Product and enquiry
              management screens should be added after the Firestore collections
              are configured.
            </p>
            <button
              type="button"
              className="button button-dark"
              onClick={async () => {
                if (auth) {
                  await signOut(auth);
                }
                setUser(null);
              }}
            >
              Sign out <LogOut size={16} />
            </button>
          </>
        ) : (
          <form className="admin-form" onSubmit={login}>
            <label>
              {hindi ? 'ईमेल पता' : 'Email address'}
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              {hindi ? 'पासवर्ड' : 'Password'}
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            {error && <p className="error-text">{error}</p>}
            <button className="button button-dark" type="submit">
              <LockKeyhole size={16} />
              {hindi ? 'सुरक्षित लॉगिन' : 'Sign in securely'}
            </button>
            <p className="admin-muted">
              Create the 2–3 administrator accounts in Firebase Authentication.
              Do not make public sign-up available for this area.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
