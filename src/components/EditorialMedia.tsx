import React from 'react';
import { Globe, Landmark, Anchor, Compass, Scale } from 'lucide-react';
import heroBriefingImg from '../assets/images/hero_global_briefing_1795858791067.jpg';
import diplomacyImg from '../assets/images/news_diplomacy_summit_1795858790025.jpg';
import maritimeImg from '../assets/images/news_maritime_trade_1795858790646.jpg';
import historySilkImg from '../assets/images/history_silk_road_1795858791330.jpg';
import economyBankImg from '../assets/images/economy_central_bank_1795858791653.jpg';

const STYLE_IMAGES: Record<string, string> = {
  diplomacy: diplomacyImg,
  maritime: maritimeImg,
  economy: economyBankImg,
  history: historySilkImg,
  globe: heroBriefingImg,
};

export const EditorialMedia: React.FC<{
  imageUrl?: string;
  plateStyle?: 'diplomacy' | 'maritime' | 'economy' | 'history' | 'globe';
  alt: string;
  className?: string;
  caption?: string;
}> = ({ imageUrl, plateStyle = 'globe', alt, className = 'h-48 w-full', caption }) => {
  const src = imageUrl || STYLE_IMAGES[plateStyle] || heroBriefingImg;

  const Icon =
    plateStyle === 'maritime'
      ? Anchor
      : plateStyle === 'diplomacy'
      ? Landmark
      : plateStyle === 'economy'
      ? Scale
      : plateStyle === 'history'
      ? Compass
      : Globe;

  return (
    <div className={`relative overflow-hidden bg-[#ECE9DF] dark:bg-[#192722] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1613]/55 via-transparent to-transparent" />
      <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-[#F7F6F0]/90">
        <span className="inline-flex items-center gap-1.5 uppercase tracking-wider">
          <Icon className="h-3.5 w-3.5 text-[#C5A66A]" />
          {caption || 'INSIGHT Editorial Plate'}
        </span>
      </div>
    </div>
  );
};

export const CountryFlagEmblem: React.FC<{
  colors: [string, string, string?];
  isoCode: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ colors, isoCode, name, size = 'md' }) => {
  const dims =
    size === 'lg' ? 'h-12 w-18' : size === 'sm' ? 'h-6 w-9' : 'h-8 w-12';
  const [c1, c2, c3] = colors;
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded border border-[#E2DFD5] dark:border-[#22342D] shadow-xs ${dims}`}
      title={`${name} (${isoCode})`}
      aria-label={`${name} flag emblem`}
    >
      <svg viewBox="0 0 60 40" className="h-full w-full">
        <rect x="0" y="0" width="60" height="13.5" fill={c1} />
        <rect x="0" y="13.5" width="60" height="13" fill={c2} />
        <rect x="0" y="26.5" width="60" height="13.5" fill={c3 || c1} />
        <rect x="0" y="0" width="60" height="40" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
      </svg>
      <span className="sr-only">{isoCode}</span>
    </div>
  );
};

export const UserAvatar: React.FC<{
  photoDataUrl?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ photoDataUrl, name, size = 'md' }) => {
  const initials = (name || 'GR')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'GR';

  const sizeCls =
    size === 'lg'
      ? 'h-20 w-20 text-xl'
      : size === 'sm'
      ? 'h-8 w-8 text-xs'
      : 'h-10 w-10 text-sm';

  if (photoDataUrl) {
    return (
      <img
        src={photoDataUrl}
        alt={name}
        referrerPolicy="no-referrer"
        className={`${sizeCls} shrink-0 rounded-full object-cover border border-[#C5A66A]/60 bg-[#174C3C]`}
      />
    );
  }

  return (
    <div
      className={`${sizeCls} shrink-0 rounded-full bg-[#174C3C] text-[#F7F6F0] font-semibold flex items-center justify-center border border-[#C5A66A]/60 select-none`}
      aria-label={name}
    >
      {initials}
    </div>
  );
};
