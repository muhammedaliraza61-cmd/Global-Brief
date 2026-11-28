import React, { useMemo, useState } from 'react';
import { Bookmark, Clock, FolderPlus, Search, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LibraryItemType, PageId } from '../types';

function targetPageForType(t: LibraryItemType): PageId {
  switch (t) {
    case 'news':
      return 'news';
    case 'geopolitics':
      return 'geopolitics';
    case 'history':
      return 'history';
    case 'country':
      return 'countries';
    case 'thinktank':
      return 'thinktank';
  }
}

function targetKeyForType(t: LibraryItemType) {
  switch (t) {
    case 'news':
      return 'newsId';
    case 'geopolitics':
      return 'geoId';
    case 'history':
      return 'historyId';
    case 'country':
      return 'countryId';
    case 'thinktank':
      return 'essayId';
  }
}

export const LibraryPage: React.FC = () => {
  const {
    state,
    createCollection,
    moveLibraryItem,
    removeLibraryItem,
    navigateWithSelection,
  } = useApp();

  const [selectedCollection, setSelectedCollection] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'title'>('recent');
  const [newColName, setNewColName] = useState('');
  const [newColDesc, setNewColDesc] = useState('');
  const [showNewColForm, setShowNewColForm] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = state.libraryItems.filter((item) => {
      if (selectedCollection !== 'All' && item.collectionName !== selectedCollection) return false;
      if (q && !item.title.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) return false;
      return true;
    });
    return sortBy === 'title'
      ? [...list].sort((a, b) => a.title.localeCompare(b.title))
      : [...list].sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  }, [state.libraryItems, selectedCollection, searchQuery, sortBy]);

  const handleCreateCollection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    await createCollection(newColName, newColDesc);
    setNewColName('');
    setNewColDesc('');
    setShowNewColForm(false);
  };

  return (
    <div className="space-y-8 animate-editorial">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
            Personal Research Archive
          </div>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            My Library & Collections
          </h1>
          <p className="mt-1 text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75">
            Organize saved articles, geopolitical dossiers, historical analyses, and country profiles across custom folders.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowNewColForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-4 py-2 text-xs font-semibold text-[#F7F6F0]"
        >
          <FolderPlus className="h-3.5 w-3.5 text-[#C5A66A]" />
          <span>New Collection</span>
        </button>
      </div>

      {showNewColForm && (
        <form
          onSubmit={(e) => void handleCreateCollection(e)}
          className="rounded-xl border border-[#C5A66A]/60 bg-white dark:bg-[#131F1B] p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-semibold mb-1">Collection Title</label>
            <input
              type="text"
              required
              value={newColName}
              onChange={(e) => setNewColName(e.target.value)}
              placeholder="e.g., Indo-Pacific Maritime"
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 text-xs outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Short Description</label>
            <input
              type="text"
              value={newColDesc}
              onChange={(e) => setNewColDesc(e.target.value)}
              placeholder="Optional research focus note"
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 text-xs outline-none"
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="rounded-lg bg-[#174C3C] px-4 py-2 text-xs font-semibold text-[#F7F6F0]">
              Create
            </button>
            <button
              type="button"
              onClick={() => setShowNewColForm(false)}
              className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Collections Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCollection('All')}
          className={`rounded-lg border px-3.5 py-2 text-xs font-semibold ${
            selectedCollection === 'All'
              ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
              : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B]'
          }`}
        >
          All Saved ({state.libraryItems.length})
        </button>
        {state.collections.map((col) => {
          const count = state.libraryItems.filter((x) => x.collectionName === col.name).length;
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => setSelectedCollection(col.name)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold ${
                selectedCollection === col.name
                  ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                  : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] hover:border-[#C5A66A]'
              }`}
            >
              {col.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Search & Sort Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] px-3 py-2 text-xs flex-1 max-w-md">
          <Search className="h-3.5 w-3.5 text-[#174C3C] dark:text-[#C5A66A]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved dossiers..."
            className="w-full bg-transparent outline-none"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'recent' | 'title')}
          className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] px-3 py-2 text-xs font-semibold outline-none"
        >
          <option value="recent">Sort: Most Recent</option>
          <option value="title">Sort: Alphabetical</option>
        </select>
      </div>

      {/* Saved Items List */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-10 text-center space-y-2">
          <Bookmark className="h-7 w-7 text-[#C5A66A] mx-auto" />
          <div className="font-editorial text-lg font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            No items saved in this collection yet
          </div>
          <p className="text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70">
            Use “Save to Collection” on any News Brief, Geopolitics Explainer, History Topic, Country Profile, or Think Tank Essay.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                  <span>{item.itemType} • {item.category}</span>
                  <span>{item.region}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigateWithSelection(targetPageForType(item.itemType), {
                      [targetKeyForType(item.itemType)]: item.itemId,
                    })
                  }
                  className="mt-1.5 text-left font-editorial text-lg font-semibold text-[#174C3C] dark:text-[#F7F6F0] hover:underline"
                >
                  {item.title}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E2DFD5] dark:border-[#22342D] text-xs">
                <select
                  value={item.collectionName}
                  onChange={(e) => void moveLibraryItem(item.itemId, e.target.value)}
                  className="rounded border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-2.5 py-1 text-xs outline-none"
                >
                  {state.collections.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => void removeLibraryItem(item.itemId)}
                  className="inline-flex items-center gap-1 text-red-600 dark:text-red-400 hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Continue Reading / Recently Viewed */}
      <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4">
        <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0] flex items-center gap-2">
          <Clock className="h-4 w-4 text-[#C5A66A]" /> Reading History & Recently Explored
        </h2>
        {state.readingHistory.length === 0 ? (
          <p className="text-xs text-[#252B29]/65 dark:text-[#ECEBE4]/65">
            Articles and dossiers you read appear here automatically so you can resume anytime.
          </p>
        ) : (
          <div className="divide-y divide-[#E2DFD5] dark:divide-[#22342D]">
            {state.readingHistory.slice(0, 8).map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() =>
                  navigateWithSelection(targetPageForType(h.itemType), {
                    [targetKeyForType(h.itemType)]: h.itemId,
                  })
                }
                className="w-full py-2.5 flex items-center justify-between gap-4 text-left hover:text-[#174C3C] dark:hover:text-[#C5A66A]"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{h.title}</div>
                  <div className="text-[11px] text-[#252B29]/60 dark:text-[#ECEBE4]/60">
                    {h.category} • {new Date(h.updatedAtMs).toLocaleDateString()}
                  </div>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-[#C5A66A] shrink-0">
                  {h.progressPct}%
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
