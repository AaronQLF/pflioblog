"use client";

import Link from 'next/link';
import type { TutorialFolderMeta } from '@/lib/tutorials';
import MacWindowCard from './MacWindowCard';

interface TutorialsCardProps {
    folders: TutorialFolderMeta[];
}

export default function TutorialsCard({ folders }: TutorialsCardProps) {
    const totalTutorials = folders.reduce((sum, f) => sum + f.tutorialCount, 0);

    return (
        <MacWindowCard
            title="C:\TUTORIALS\"
            actionText={`${folders.length} FOLDER${folders.length === 1 ? '' : 'S'} · ${totalTutorials} FILE${totalTutorials === 1 ? '' : 'S'}`}
        >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4 pb-2 border-b-2 border-b-[#808080] border-t border-t-white">
                <div>
                    <span className="text-[10px] font-mono font-bold text-[#000080] dark:text-[#33ff33] block uppercase tracking-wider">
                        ★ GUIDES &amp; DEEP-DIVE FOLDERS ★
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold font-serif mb-0">Tutorials</h2>
                </div>
                <Link href="/tutorials" className="retro-btn text-xs font-mono">
                    Open Explorer ({folders.length}) &rarr;
                </Link>
            </div>

            {folders.length === 0 ? (
                <p className="text-sm font-serif">No tutorial folders found in C:\TUTORIALS\.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {folders.map((folder) => (
                        <Link
                            key={folder.slug}
                            href={`/tutorials/${folder.slug}`}
                            className="group block no-underline !text-inherit"
                        >
                            {/* Classic folder tab */}
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#e8d27c] dark:bg-[#0f380f] border-2 border-b-0 border-t-[#ffffff] border-l-[#ffffff] border-r-[#808080] dark:border-t-[#00aa00] dark:border-l-[#00aa00] dark:border-r-[#003300] font-mono text-[10px] font-bold text-black dark:text-[#33ff33] uppercase">
                                <span>📁</span>
                                <span>{folder.slug.toUpperCase()}/</span>
                            </div>
                            {/* Folder body */}
                            <div className="p-3 retro-outset bg-[#f4e7a8] group-hover:bg-[#faefb8] dark:bg-[#082208] dark:group-hover:bg-[#0d300d] transition-colors">
                                <div className="flex items-start justify-between gap-2 mb-1.5">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <span className="text-xl leading-none select-none">{folder.icon}</span>
                                        <h3 className="text-base font-bold font-serif m-0 text-[#000080] dark:text-[#33ff33] group-hover:underline truncate">
                                            {folder.title}
                                        </h3>
                                    </div>
                                    <span className="shrink-0 px-1.5 py-0.5 bg-[#000080] text-white dark:bg-[#005500] dark:text-[#33ff33] font-mono text-[10px] font-bold">
                                        {folder.tutorialCount} {folder.tutorialCount === 1 ? 'GUIDE' : 'GUIDES'}
                                    </span>
                                </div>

                                <p className="text-xs font-serif text-black dark:text-[#99ff99] line-clamp-2 mb-2.5">
                                    {folder.description}
                                </p>

                                {folder.tutorials.length > 0 && (
                                    <div className="retro-inset bg-white dark:bg-black px-2 py-1.5 space-y-1">
                                        {folder.tutorials.slice(0, 2).map((t, idx) => (
                                            <div
                                                key={t.slug}
                                                className="text-[11px] font-mono text-black dark:text-[#33ff33] truncate"
                                            >
                                                <span className="text-[#555555] dark:text-[#00aa00]">
                                                    {String(idx + 1).padStart(2, '0')}.
                                                </span>{' '}
                                                {t.title}
                                            </div>
                                        ))}
                                        {folder.tutorials.length > 2 && (
                                            <div className="text-[10px] font-mono text-[#555555] dark:text-[#00aa00]">
                                                + {folder.tutorials.length - 2} more...
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </MacWindowCard>
    );
}
