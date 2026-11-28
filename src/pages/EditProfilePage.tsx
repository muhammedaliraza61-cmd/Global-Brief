import React, { useState } from 'react';
import { ArrowLeft, Camera, Mail, Save, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserAvatar } from '../components/EditorialMedia';
import { LanguageCode, ProfileVisibility } from '../types';

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas unavailable'));
        const minDim = Math.min(img.width, img.height);
        const sx = (img.width - minDim) / 2;
        const sy = (img.height - minDim) / 2;
        ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

export const EditProfilePage: React.FC = () => {
  const { user, state, updateUserProfileDetails, requestEmailChange, setActivePage } = useApp();
  const p = state.profile;

  const [fullName, setFullName] = useState(p.fullName);
  const [displayName, setDisplayName] = useState(p.displayName);
  const [username, setUsername] = useState(p.username);
  const [bio, setBio] = useState(p.bio);
  const [country, setCountry] = useState(p.country);
  const [language, setLanguage] = useState<LanguageCode>(p.language);
  const [visibility, setVisibility] = useState<ProfileVisibility>(p.visibility);
  const [photoDataUrl, setPhotoDataUrl] = useState(p.photoDataUrl);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Email change form
  const [newEmail, setNewEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [emailStatus, setEmailStatus] = useState<string | null>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setUploadError('Please upload a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image must be smaller than 5 MB.');
      return;
    }
    try {
      const compressed = await compressImageToDataUrl(file);
      setPhotoDataUrl(compressed);
    } catch {
      setUploadError('Unable to process that image file.');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateUserProfileDetails({
      fullName,
      displayName,
      username,
      bio,
      country,
      language,
      visibility,
      photoDataUrl,
    });
    setSaving(false);
    setActivePage('profile');
  };

  const handleEmailUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailStatus(null);
    const res = await requestEmailChange(newEmail, currentPassword);
    if (res.ok) {
      setEmailStatus(`Verification link sent to ${newEmail}. Click it to complete the update.`);
      setNewEmail('');
      setCurrentPassword('');
    } else {
      setEmailStatus(res.error || 'Could not initiate email update.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-editorial">
      <div className="flex items-center justify-between border-b border-[#E2DFD5] dark:border-[#22342D] pb-4">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Edit Profile
          </h1>
          <p className="text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70">
            Update your researcher identity, avatar portrait, country focus, and profile visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActivePage('profile')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174C3C] dark:text-[#C5A66A] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Profile
        </button>
      </div>

      <form
        onSubmit={(e) => void handleSave(e)}
        className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 space-y-6"
      >
        {/* Photo Upload */}
        <div className="flex flex-wrap items-center gap-5 pb-5 border-b border-[#E2DFD5] dark:border-[#22342D]">
          <UserAvatar photoDataUrl={photoDataUrl} name={displayName} size="lg" />
          <div className="space-y-2 text-xs">
            <div className="font-semibold text-[#174C3C] dark:text-[#F7F6F0]">Profile Portrait</div>
            <div className="flex flex-wrap gap-2">
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-1.5 font-semibold cursor-pointer hover:border-[#C5A66A]">
                <Camera className="h-3.5 w-3.5 text-[#C5A66A]" />
                <span>Upload Image</span>
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => void handlePhotoChange(e)} className="hidden" />
              </label>
              {photoDataUrl && (
                <button
                  type="button"
                  onClick={() => setPhotoDataUrl('')}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-300 px-3 py-1.5 font-semibold text-red-600 dark:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              )}
            </div>
            {uploadError && <p className="text-red-600">{uploadError}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Display Name</label>
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Username (@handle)</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Country / Location</label>
            <input
              type="text"
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Preferred Interface Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            >
              <option value="en">English (EN)</option>
              <option value="ur">Urdu (اردو)</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">Profile Visibility</label>
            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as ProfileVisibility)}
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            >
              <option value="private">Private (Only Me)</option>
              <option value="public">Public Researcher Card</option>
            </select>
          </div>
        </div>

        <div className="text-xs">
          <label className="block font-semibold mb-1">Research Bio</label>
          <textarea
            rows={3}
            maxLength={400}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] p-3 outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-5 py-2.5 text-xs font-semibold text-[#F7F6F0] hover:bg-[#123c2f]"
        >
          <Save className="h-3.5 w-3.5 text-[#C5A66A]" />
          <span>{saving ? 'Saving...' : 'Save Profile Changes'}</span>
        </button>
      </form>

      {/* Verified Email Update */}
      {user && (
        <form
          onSubmit={(e) => void handleEmailUpdate(e)}
          className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4 text-xs"
        >
          <div className="font-editorial text-lg font-semibold text-[#174C3C] dark:text-[#F7F6F0] flex items-center gap-2">
            <Mail className="h-4 w-4 text-[#C5A66A]" /> Update Account Email (Verification Required)
          </div>
          <p className="text-[#252B29]/70 dark:text-[#ECEBE4]/70">
            Current email: <strong>{user.email}</strong>. A verification email will be sent to your new address before switching.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="email"
              required
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="New email address"
              className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            />
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password (if email/password account)"
              className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 outline-none"
            />
          </div>
          {emailStatus && <div className="text-[#174C3C] dark:text-[#C5A66A] font-medium">{emailStatus}</div>}
          <button type="submit" className="rounded-lg border border-[#174C3C] dark:border-[#C5A66A] px-4 py-2 font-semibold text-[#174C3C] dark:text-[#C5A66A]">
            Send Email Change Verification
          </button>
        </form>
      )}
    </div>
  );
};
