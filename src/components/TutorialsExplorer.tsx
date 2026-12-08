"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { TutorialFolderMeta } from '@/lib/tutorials';
import MacWindowCard from './MacWindowCard';

interface TutorialsExplorerProps {
    folders: TutorialFolderMeta[];
}

export default function TutorialsExplorer({ folders }: TutorialsExplorerProps) {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [query, setQuery] = useState('');

    const totalTutorials = useMemo(
        () => folders.reduce((sum, folder) => sum + folder.tutorialCount, 0),
        [folders]
    );

    const filteredFolders = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return folders;
        return folders.filter((folder) => {
            if (folder.title.toLowerCase().includes(q)) return true;
            if (folder.slug.toLowerCase().includes(q)) return true;
            if (folder.description.toLowerCase().includes(q)) return true;
            if (folder.tags.some((tag) => tag.toLowerCase().includes(q))) return true;
            return folder.tutorials.some(
                (t) =>
                    t.title.toLowerCase().includes(q) ||
                    t.excerpt.toLowerCase().includes(q) ||
                    t.tags.some((tag) => tag.toLowerCase().includes(q))
            );
        });
    }, [folders, query]);

    return (
        <MacWindowCard
            title="Exploring - C:\TUTORIALS\"
            actionText={`${folders.length} FOLDER${folders.length === 1 ? '' : 'S'} · ${totalTutorials} FILE${totalTutorials === 1 ? '' : 'S'}`}
        >
            {/* Header Intro */}
            <div className="mb-4 pb-3 border-b-2 border-b-[#808080] border-t border-t-white">
                <span className="text-[10px] font-mono font-bold text-[#000080] dark:text-[#33ff33] block uppercase tracking-wider">
                    ★ DIRECTORY INDEX // STEP-BY-STEP METHODS ★
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold font-serif mt-0.5 mb-1">
                    Tutorials
                </h1>
                <p className="text-sm font-serif text-[#333333] dark:text-[#99ff99] mb-0">
                    Organized by topic folders. Open a folder to browse guides, worked examples, and advanced methods.
                </p>
            </div>

            {/* Explorer Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 p-2 retro-outset bg-[#c0c0c0] dark:bg-[#0a1f0a]">
                <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                    <span className="font-mono text-xs font-bold text-black dark:text-[#33ff33] shrink-0">
                        Path:
                    </span>
                    <div className="retro-inset bg-white dark:bg-black px-2 py-0.5 font-mono text-xs text-black dark:text-[#33ff33] flex-1 truncate">
                        C:\TUTORIALS\
                    </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                    <div className="retro-inset bg-white dark:bg-black px-2 py-0.5 flex items-center gap-1">
                        <span className="text-xs select-none">🔍</span>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Filter folders..."
                            aria-label="Filter tutorial folders"
                            className="bg-transparent font-mono text-xs text-black dark:text-[#33ff33] placeholder:text-[#666666] dark:placeholder:text-[#008800] outline-none w-32 sm:w-44"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => setQuery('')}
                                className="font-mono text-[10px] text-[#000080] dark:text-[#33ff33] font-bold"
                                aria-label="Clear filter"
                            >
                                [X]
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            onClick={() => setViewMode('grid')}
                            className={`retro-btn text-xs font-mono ${
                                viewMode === 'grid' ? 'font-bold underline' : ''
                            }`}
                            aria-pressed={viewMode === 'grid'}
                        >
                            ▦ Folders
                        </button>
                        <button
                            type="button"
                            onClick={() => setViewMode('list')}
                            className={`retro-btn text-xs font-mono ${
                                viewMode === 'list' ? 'font-bold underline' : ''
                            }`}
                            aria-pressed={viewMode === 'list'}
                        >
                            ☰ Details
                        </button>
                    </div>
                </div>
            </div>

            {/* Explorer Content Pane */}
            <div className="retro-inset bg-white dark:bg-black p-4 min-h-[260px]">
                {filteredFolders.length === 0 ? (
                    <div className="py-12 text-center font-mono text-xs text-[#555555] dark:text-[#00aa00]">
                        {query
                            ? `No folders or tutorials matching "${query}".`
                            : 'This directory is empty.'}
                    </div>
                ) : viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredFolders.map((folder) => (
                            <Link
                                key={folder.slug}
                                href={`/tutorials/${folder.slug}`}
                                className="group block no-underline !text-inherit"
                            >
                                {/* Folder Tab */}
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#e8d27c] dark:bg-[#0f380f] border-2 border-b-0 border-t-[#ffffff] border-l-[#ffffff] border-r-[#808080] dark:border-t-[#00aa00] dark:border-l-[#00aa00] dark:border-r-[#003300] font-mono text-[10px] font-bold text-black dark:text-[#33ff33] uppercase">
                                    <span>📁</span>
                                    <span>{folder.slug}/</span>
                                </div>

                                {/* Folder Card Body */}
                                <div className="p-3.5 retro-outset bg-[#f4e7a8] group-hover:bg-[#faefb8] dark:bg-[#082208] dark:group-hover:bg-[#0d300d] transition-colors h-full">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="text-2xl leading-none select-none">{folder.icon}</span>
                                            <h2 className="text-lg font-bold font-serif m-0 text-[#000080] dark:text-[#33ff33] group-hover:underline truncate">
                                                {folder.title}
                                            </h2>
                                        </div>
                                        <span className="shrink-0 px-1.5 py-0.5 bg-[#000080] text-white dark:bg-[#005500] dark:text-[#33ff33] font-mono text-[10px] font-bold">
                                            {folder.tutorialCount}{' '}
                                            {folder.tutorialCount === 1 ? 'ITEM' : 'ITEMS'}
                                        </span>
                                    </div>

                                    <p className="text-xs font-serif text-black dark:text-[#99ff99] mb-3 leading-relaxed">
                                        {folder.description}
                                    </p>

                                    {folder.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mb-3">
                                            {folder.tags.map((tag) => (
                                                <span key={tag} className="tag text-[10px]">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <div className="retro-inset bg-white dark:bg-black px-2.5 py-2 space-y-1">
                                        {folder.tutorials.length === 0 ? (
                                            <div className="text-[11px] font-mono text-[#666666] dark:text-[#008800] italic">
                                                (empty folder — ready for guides)
                                            </div>
                                        ) : (
                                            <>
                                                {folder.tutorials.slice(0, 3).map((t, idx) => (
                                                    <div
                                                        key={t.slug}
                                                        className="text-[11px] font-mono text-black dark:text-[#33ff33] truncate"
                                                    >
                                                        <span className="text-[#555555] dark:text-[#00aa00]">
                                                            [{String(idx + 1).padStart(2, '0')}]
                                                        </span>{' '}
                                                        {t.title}
                                                    </div>
                                                ))}
                                                {folder.tutorials.length > 3 && (
                                                    <div className="text-[10px] font-mono text-[#000080] dark:text-[#00ffff]">
                                                        + {folder.tutorials.length - 3} more inside &rarr;
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse font-mono text-xs text-left">
                            <thead>
                                <tr className="bg-[#c0c0c0] dark:bg-[#0a250a] text-black dark:text-[#33ff33]">
                                    <th className="p-2 border border-[#808080] dark:border-[#005500]">Folder</th>
                                    <th className="p-2 border border-[#808080] dark:border-[#005500]">Description</th>
                                    <th className="p-2 border border-[#808080] dark:border-[#005500] text-right">Files</th>
                                    <th className="p-2 border border-[#808080] dark:border-[#005500]">Updated</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredFolders.map((folder) => (
                                    <tr
                                        key={folder.slug}
                                        className="hover:bg-[#e6eefc] dark:hover:bg-[#082208] border-b border-[#d4d0c8] dark:border-[#003300]"
                                    >
                                        <td className="p-2 whitespace-nowrap font-bold">
                                            <Link
                                                href={`/tutorials/${folder.slug}`}
                                                className="inline-flex items-center gap-1.5 text-[#0000ee] dark:text-[#00ffff] hover:underline"
                                            >
                                                <span>📁</span>
                                                <span>{folder.title}</span>
                                            </Link>
                                        </td>
                                        <td className="p-2 font-serif text-black dark:text-[#33ff33]">
                                            {folder.description}
                                        </td>
                                        <td className="p-2 text-right whitespace-nowrap text-black dark:text-[#33ff33]">
                                            {folder.tutorialCount}
                                        </td>
                                        <td className="p-2 whitespace-nowrap text-[#555555] dark:text-[#00aa00]">
                                            {folder.latestDate
                                                ? new Date(folder.latestDate).toISOString().split('T')[0]
                                                : '—'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Explorer Status Bar */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-black dark:text-[#33ff33]">
                <div className="retro-inset bg-[#c0c0c0] dark:bg-[#0a1f0a] px-2 py-0.5">
                    {filteredFolders.length} folder(s) shown
                </div>
                <div className="retro-inset bg-[#c0c0c0] dark:bg-[#0a1f0a] px-2 py-0.5">
                    Total: {totalTutorials} tutorial(s) across {folders.length} folder(s)
                </div>
            </div>
        </MacWindowCard>
    );
}
