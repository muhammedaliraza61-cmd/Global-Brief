import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Globe, KeyRound, Mail, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AuthPage: React.FC = () => {
  const { user, signInWithGoogle, registerWithEmail, loginWithEmail, sendResetEmail, setActivePage } = useApp();

  const [tab, setTab] = useState<'login' | 'register' | 'reset'>('login');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  if (user) {
    return (
      <div className="max-w-lg mx-auto rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-8 text-center space-y-4 animate-editorial">
        <CheckCircle2 className="h-10 w-10 text-[#174C3C] dark:text-[#52B788] mx-auto" />
        <h1 className="font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
          Signed In as {user.displayName || user.email}
        </h1>
        <p className="text-xs text-[#252B29]/75 dark:text-[#ECEBE4]/75">
          {user.emailVerified
            ? 'Your account is verified and synchronized with cloud storage.'
            : 'Please verify your email address from the banner above to activate cloud sync.'}
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setActivePage('profile')}
            className="rounded-lg bg-[#174C3C] px-5 py-2.5 text-xs font-semibold text-[#F7F6F0]"
          >
            Go to My Profile
          </button>
          <button
            type="button"
            onClick={() => setActivePage('dashboard')}
            className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-5 py-2.5 text-xs font-semibold"
          >
            Main Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleGoogle = async () => {
    setBusy(true);
    setErrorMsg(null);
    const res = await signInWithGoogle();
    setBusy(false);
    if (res.ok) setActivePage('dashboard');
    else setErrorMsg(res.error || 'Google sign-in failed.');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (tab === 'reset') {
      setBusy(true);
      const res = await sendResetEmail(email);
      setBusy(false);
      if (res.ok) setInfoMsg('Password reset link sent if an account exists for that email.');
      else setErrorMsg(res.error || 'Could not send reset email.');
      return;
    }

    if (tab === 'register') {
      if (password.length < 8) {
        setErrorMsg('Password must be at least 8 characters long.');
        return;
      }
      setBusy(true);
      const res = await registerWithEmail({ fullName, username, email, password });
      setBusy(false);
      if (res.ok) {
        setInfoMsg('Account created! Please check your inbox and verify your email before syncing to the cloud.');
        setActivePage('profile');
      } else {
        setErrorMsg(res.error || 'Registration failed.');
      }
      return;
    }

    setBusy(true);
    const res = await loginWithEmail({ email, password, rememberMe });
    setBusy(false);
    if (res.ok) {
      setActivePage('dashboard');
    } else {
      setErrorMsg(res.error || 'Sign in failed.');
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6 animate-editorial">
      <div className="text-center space-y-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#174C3C] text-[#C5A66A] mx-auto">
          <Globe className="h-5 w-5" />
        </div>
        <h1 className="font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
          INSIGHT Account Access
        </h1>
        <p className="text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70">
          Sync your saved collections, reading progress, quiz scores, and regional preferences across devices.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-7 space-y-5 shadow-xs">
        <button
          type="button"
          disabled={busy}
          onClick={() => void handleGoogle()}
          className="w-full flex items-center justify-center gap-2.5 rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] py-2.5 text-sm font-semibold hover:border-[#C5A66A] transition-colors"
        >
          <span className="h-4 w-4 rounded-full bg-[#174C3C] text-[#F7F6F0] text-[10px] font-bold flex items-center justify-center">
            G
          </span>
          <span>Continue with Google</span>
        </button>

        <div className="relative flex items-center justify-center text-[11px] uppercase tracking-wider text-[#252B29]/50 dark:text-[#ECEBE4]/50">
          <span className="border-t border-[#E2DFD5] dark:border-[#22342D] flex-1" />
          <span className="px-3">Or with Email</span>
          <span className="border-t border-[#E2DFD5] dark:border-[#22342D] flex-1" />
        </div>

        <div className="grid grid-cols-3 rounded-lg bg-[#F7F6F0] dark:bg-[#182621] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => { setTab('login'); setErrorMsg(null); setInfoMsg(null); }}
            className={`rounded-md py-1.5 ${tab === 'login' ? 'bg-[#174C3C] text-[#F7F6F0]' : ''}`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setTab('register'); setErrorMsg(null); setInfoMsg(null); }}
            className={`rounded-md py-1.5 ${tab === 'register' ? 'bg-[#174C3C] text-[#F7F6F0]' : ''}`}
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => { setTab('reset'); setErrorMsg(null); setInfoMsg(null); }}
            className={`rounded-md py-1.5 ${tab === 'reset' ? 'bg-[#174C3C] text-[#F7F6F0]' : ''}`}
          >
            Reset
          </button>
        </div>

        {errorMsg && (
          <div className="rounded-lg border border-red-300 bg-red-50 dark:bg-red-950/30 p-3 text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {infoMsg && (
          <div className="rounded-lg border border-[#174C3C]/30 bg-[#174C3C]/10 p-3 text-xs text-[#174C3C] dark:text-[#A7BDAA]">
            {infoMsg}
          </div>
        )}

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5 text-xs">
          {tab === 'register' && (
            <>
              <div>
                <label className="block font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Ayesha Khan"
                  className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="ayesha_research"
                  className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
                />
              </div>
            </>
          )}

          <div>
            <label className="block font-semibold mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            />
          </div>

          {tab !== 'reset' && (
            <div>
              <label className="block font-semibold mb-1">Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={tab === 'register' ? 'Minimum 8 characters' : 'Enter your password'}
                className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
              />
            </div>
          )}

          {tab === 'login' && (
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-[#174C3C]"
              />
              <span>Keep me signed in on this browser (Remember me)</span>
            </label>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#174C3C] py-2.5 text-xs font-semibold text-[#F7F6F0] hover:bg-[#123c2f] disabled:opacity-50"
          >
            {tab === 'register' ? <UserPlus className="h-4 w-4 text-[#C5A66A]" /> : tab === 'reset' ? <Mail className="h-4 w-4 text-[#C5A66A]" /> : <KeyRound className="h-4 w-4 text-[#C5A66A]" />}
            <span>
              {busy
                ? 'Processing...'
                : tab === 'register'
                ? 'Create Account & Send Verification'
                : tab === 'reset'
                ? 'Send Password Reset Email'
                : 'Sign In'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
