import React, { useState } from 'react';
import { Bookmark, Check, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LibraryItemType } from '../types';

export const SaveToLibraryButton: React.FC<{
  itemId: string;
  itemType: LibraryItemType;
  title: string;
  category: string;
  region: string;
  progressPct?: number;
}> = ({ itemId, itemType, title, category, region, progressPct = 25 }) => {
  const { state, saveLibraryItem, removeLibraryItem } = useApp();
  const [openMenu, setOpenMenu] = useState(false);

  const safeId = itemId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  const existing = state.libraryItems.find((x) => x.itemId === safeId);

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={() => {
          if (existing) {
            void removeLibraryItem(safeId);
          } else {
            setOpenMenu((v) => !v);
          }
        }}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
          existing
            ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
            : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] hover:border-[#C5A66A]'
        }`}
      >
        {existing ? <Check className="h-3.5 w-3.5 text-[#C5A66A]" /> : <Bookmark className="h-3.5 w-3.5" />}
        <span>{existing ? `Saved (${existing.collectionName})` : 'Save to Collection'}</span>
        {!existing && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
      </button>

      {openMenu && !existing && (
        <div className="absolute right-0 top-full mt-1.5 w-64 rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] shadow-lg z-30 py-1">
          <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#C5A66A] border-b border-[#E2DFD5] dark:border-[#22342D]">
            Choose Research Collection
          </div>
          {state.collections.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => {
                setOpenMenu(false);
                void saveLibraryItem({
                  itemId: safeId,
                  itemType,
                  title,
                  category,
                  region,
                  collectionName: col.name,
                  progressPct,
                });
              }}
              className="w-full text-left px-3 py-2 text-xs font-medium hover:bg-[#F7F6F0] dark:hover:bg-[#192923] transition-colors"
            >
              {col.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
