import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Download, KeyRound, LogOut, Shield, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AccountSettingsPage: React.FC = () => {
  const {
    user,
    isCloudSynced,
    updateUserPassword,
    deleteUserAccount,
    exportPersonalData,
    signOutUser,
    resendVerification,
    refreshVerification,
    setActivePage,
  } = useApp();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwStatus, setPwStatus] = useState<string | null>(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const hasPasswordProvider = Boolean(user?.providerData?.some((p) => p.providerId === 'password'));
  const hasGoogleProvider = Boolean(user?.providerData?.some((p) => p.providerId === 'google.com'));

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwStatus(null);
    if (newPassword.length < 8) {
      setPwStatus('New password must be at least 8 characters long.');
      return;
    }
    const res = await updateUserPassword(currentPassword, newPassword);
    if (res.ok) {
      setPwStatus('Password updated cleanly.');
      setCurrentPassword('');
      setNewPassword('');
    } else {
      setPwStatus(res.error || 'Could not update password.');
    }
  };

  const handleDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (deleteConfirmText !== 'DELETE') {
      setDeleteError('Please type DELETE in all caps to confirm.');
      return;
    }
    setDeleting(true);
    setDeleteError(null);
    const res = await deleteUserAccount(hasPasswordProvider ? deletePassword : undefined);
    setDeleting(false);
    if (res.ok) {
      setShowDeleteModal(false);
    } else {
      setDeleteError(res.error || 'Account deletion could not be completed.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-editorial">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
          Security, Connected Accounts & Data Rights
        </div>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
          Account Settings & Privacy
        </h1>
      </div>

      {/* Connected Accounts & Verification */}
      <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4">
        <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0] flex items-center gap-2">
          <Shield className="h-4 w-4 text-[#C5A66A]" /> Connected Authentication & Verification
        </h2>

        {!user ? (
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-[#252B29]/75 dark:text-[#ECEBE4]/75">
              You are browsing locally without a signed-in account.
            </span>
            <button
              type="button"
              onClick={() => setActivePage('auth')}
              className="rounded-lg bg-[#174C3C] px-4 py-2 font-semibold text-[#F7F6F0]"
            >
              Sign In / Create Account
            </button>
          </div>
        ) : (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D]">
                <div className="font-bold">Google OAuth</div>
                <div className="mt-1 text-[#252B29]/75 dark:text-[#ECEBE4]/75">
                  {hasGoogleProvider ? 'Connected & Active' : 'Not linked'}
                </div>
              </div>
              <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D]">
                <div className="font-bold">Email Verification & Cloud Sync</div>
                <div className="mt-1 flex items-center gap-1.5">
                  {isCloudSynced ? (
                    <span className="inline-flex items-center gap-1 text-[#174C3C] dark:text-[#52B788] font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Verified ({user.email})
                    </span>
                  ) : (
                    <div className="space-y-2">
                      <span className="text-amber-700 dark:text-amber-400 font-semibold">Pending verification</span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => void resendVerification()}
                          className="underline font-semibold"
                        >
                          Resend
                        </button>
                        <button
                          type="button"
                          onClick={() => void refreshVerification()}
                          className="underline font-semibold"
                        >
                          Refresh
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <span className="text-[#252B29]/65 dark:text-[#ECEBE4]/65">
                Active session UID: <code className="font-mono-tabular">{user.uid.slice(0, 12)}…</code>
              </span>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-3.5 py-2 font-semibold hover:border-[#C5A66A]"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out of Session
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Change Password */}
      {hasPasswordProvider && (
        <form
          onSubmit={(e) => void handlePasswordChange(e)}
          className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4 text-xs"
        >
          <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0] flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-[#C5A66A]" /> Change Password
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password"
              className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            />
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password (min 8 characters)"
              className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            />
          </div>
          {pwStatus && <div className="font-medium text-[#174C3C] dark:text-[#C5A66A]">{pwStatus}</div>}
          <button type="submit" className="rounded-lg bg-[#174C3C] px-4 py-2 font-semibold text-[#F7F6F0]">
            Update Password
          </button>
        </form>
      )}

      {/* Data Export & Legal */}
      <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4 text-xs">
        <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
          Personal Data Portability & Governance
        </h2>
        <p className="text-[#252B29]/75 dark:text-[#ECEBE4]/75">
          Download a complete JSON archive of your profile preferences, saved library collections, reading history, and quiz records.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={exportPersonalData}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#174C3C] px-4 py-2 font-semibold text-[#F7F6F0]"
          >
            <Download className="h-3.5 w-3.5 text-[#C5A66A]" /> Download Personal Data (JSON)
          </button>
          <button
            type="button"
            onClick={() => setActivePage('privacy')}
            className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-4 py-2 font-semibold"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setActivePage('terms')}
            className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-4 py-2 font-semibold"
          >
            Terms & Editorial Standards
          </button>
        </div>
      </section>

      {/* Danger Zone: Permanent Account Deletion */}
      {user && (
        <section className="rounded-2xl border border-red-300 dark:border-red-900/60 bg-white dark:bg-[#131F1B] p-6 space-y-3 text-xs">
          <h2 className="font-editorial text-xl font-semibold text-red-700 dark:text-red-400 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" /> Permanent Account Deletion
          </h2>
          <p className="text-[#252B29]/75 dark:text-[#ECEBE4]/75">
            Permanently remove your INSIGHT account, profile details, saved collections, reading history, and quiz attempts. This action cannot be undone.
          </p>
          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-400 px-4 py-2 font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            <Trash2 className="h-3.5 w-3.5" /> Delete Account Permanently
          </button>
        </section>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <form
            onSubmit={(e) => void handleDeleteAccount(e)}
            className="w-full max-w-md rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4 text-xs shadow-2xl"
          >
            <h3 className="font-editorial text-xl font-semibold text-red-700 dark:text-red-400">
              Confirm Permanent Account Deletion
            </h3>
            <p className="text-[#252B29]/80 dark:text-[#ECEBE4]/80">
              Type <strong>DELETE</strong> below to permanently erase your account and cloud records.
            </p>
            <input
              type="text"
              required
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Type DELETE"
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            />
            {hasPasswordProvider && (
              <input
                type="password"
                required
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                placeholder="Confirm your current password"
                className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
              />
            )}
            {deleteError && <div className="text-red-600">{deleteError}</div>}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-4 py-2 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={deleting}
                className="rounded-lg bg-red-700 px-4 py-2 font-semibold text-white disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Permanently Delete'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => (
  <div className="max-w-3xl mx-auto rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-8 space-y-5 animate-editorial">
    <h1 className="font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
      Privacy Policy
    </h1>
    <p className="text-sm text-[#252B29]/80 dark:text-[#ECEBE4]/80 leading-relaxed">
      INSIGHT — The World Explained respects reader privacy and data minimization. When you browse in Guest Mode, preferences and bookmarks remain strictly in your browser’s local storage.
    </p>
    <p className="text-sm text-[#252B29]/80 dark:text-[#ECEBE4]/80 leading-relaxed">
      When you sign in with a verified account, your profile preferences, saved library collections, reading progress, and quiz scores are isolated per-user under strict owner-only security rules. You may export a full JSON copy or permanently delete your account at any time from Account Settings.
    </p>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="max-w-3xl mx-auto rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-8 space-y-5 animate-editorial">
    <h1 className="font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
      Terms & Editorial Standards
    </h1>
    <p className="text-sm text-[#252B29]/80 dark:text-[#ECEBE4]/80 leading-relaxed">
      INSIGHT distinguishes clearly between verified live RSS dispatches, dated curated background briefings, historical data baselines, and forward-looking analytical scenarios. No fabricated statistics, invented quotes, or unverified claims are presented as breaking news.
    </p>
    <p className="text-sm text-[#252B29]/80 dark:text-[#ECEBE4]/80 leading-relaxed">
      AI-assisted research briefings generated via INSIGHT AI are structured to highlight established historical foundations alongside competing analytical viewpoints and honest caveats.
    </p>
  </div>
);
