import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import FadeIn from '@/components/FadeIn';
import MacWindowCard from '@/components/MacWindowCard';
import { getAllTutorialFolderSlugs, getTutorialFolder } from '@/lib/tutorials';

export async function generateStaticParams() {
    return getAllTutorialFolderSlugs().map((folder) => ({ folder }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ folder: string }>;
}) {
    const { folder: folderSlug } = await params;
    const folder = getTutorialFolder(folderSlug);
    if (!folder) return {};
    return {
        title: `${folder.title} Tutorials | Aaron (Haroun) Guessous`,
        description: folder.description,
    };
}

export default async function TutorialFolderPage({
    params,
}: {
    params: Promise<{ folder: string }>;
}) {
    const { folder: folderSlug } = await params;
    const folder = getTutorialFolder(folderSlug);
    if (!folder) notFound();

    const dosPath = `C:\\TUTORIALS\\${folder.slug.toUpperCase()}\\`;

    return (
        <main className="min-h-screen pb-16">
            <Header />
            <div className="container mt-6 sm:mt-8">
                {/* Retro Explorer Navigation Strip */}
                <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs">
                    <Link href="/tutorials" className="retro-btn text-xs">
                        &larr; Up One Level (C:\TUTORIALS\)
                    </Link>
                    <span className="retro-inset bg-white dark:bg-black px-2 py-1 text-black dark:text-[#33ff33]">
                        {dosPath}
                    </span>
                </div>

                <FadeIn>
                    <MacWindowCard
                        title={dosPath}
                        actionText={`${folder.tutorialCount} FILE${folder.tutorialCount === 1 ? '' : 'S'}`}
                    >
                        {/* Folder Header */}
                        <div className="mb-5 pb-3 border-b-2 border-b-[#808080] border-t border-t-white">
                            <div className="flex flex-wrap items-center gap-3 mb-2">
                                <span className="text-3xl leading-none select-none">{folder.icon}</span>
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-[#000080] dark:text-[#33ff33] block uppercase tracking-wider">
                                        ★ TUTORIAL FOLDER // {folder.slug.toUpperCase()} ★
                                    </span>
                                    <h1 className="text-2xl sm:text-3xl font-bold font-serif m-0">
                                        {folder.title}
                                    </h1>
                                </div>
                            </div>
                            <p className="text-sm sm:text-base font-serif text-black dark:text-[#99ff99] mb-2">
                                {folder.description}
                            </p>
                            {folder.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                    {folder.tags.map((tag) => (
                                        <span key={tag} className="tag text-[11px]">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Files inside folder */}
                        <div className="retro-inset bg-white dark:bg-black p-3 sm:p-4">
                            {folder.tutorials.length === 0 ? (
                                <div className="py-10 text-center space-y-2">
                                    <p className="font-mono text-xs font-bold text-black dark:text-[#33ff33]">
                                        No tutorials in {dosPath} yet.
                                    </p>
                                    <p className="font-serif text-xs text-[#555555] dark:text-[#00aa00]">
                                        Add Markdown files to{' '}
                                        <code>content/tutorials/{folder.slug}/</code> to publish guides here.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {folder.tutorials.map((tutorial, idx) => (
                                        <article
                                            key={tutorial.slug}
                                            className="p-3 retro-outset bg-[#f5f5f5] hover:bg-[#e8eef8] dark:bg-[#051805] dark:hover:bg-[#0a260a] transition-colors"
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#555555] dark:text-[#00aa00] mb-1.5">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="font-bold text-black dark:text-[#33ff33]">
                                                        [{String(tutorial.order ?? idx + 1).padStart(2, '0')}]
                                                    </span>
                                                    <span>📄 {tutorial.slug}.md</span>
                                                    {tutorial.date && (
                                                        <span>
                                                            ·{' '}
                                                            {new Date(tutorial.date).toLocaleDateString('en-US', {
                                                                month: 'short',
                                                                day: 'numeric',
                                                                year: 'numeric',
                                                            })}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    {tutorial.difficulty && (
                                                        <span className="px-1.5 py-0.5 bg-[#000080] text-white dark:bg-[#005500] dark:text-[#33ff33] text-[10px] font-bold uppercase">
                                                            {tutorial.difficulty}
                                                        </span>
                                                    )}
                                                    <span className="tag text-[10px]">
                                                        {tutorial.readingTime} min read
                                                    </span>
                                                </div>
                                            </div>

                                            <h2 className="text-lg font-bold font-serif mt-0 mb-1 leading-snug">
                                                <Link
                                                    href={`/tutorials/${folder.slug}/${tutorial.slug}`}
                                                    className="text-[#0000ee] dark:text-[#00ffff] hover:underline"
                                                >
                                                    {tutorial.title}
                                                </Link>
                                            </h2>

                                            {tutorial.excerpt && (
                                                <p className="text-xs sm:text-sm font-serif text-black dark:text-[#99ff99] mb-2">
                                                    {tutorial.excerpt}
                                                </p>
                                            )}

                                            {tutorial.tags.length > 0 && (
                                                <div className="flex flex-wrap gap-1">
                                                    {tutorial.tags.map((tag) => (
                                                        <span key={tag} className="tag text-[10px]">
                                                            #{tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </article>
                                    ))}
                                </div>
                            )}
                        </div>
                    </MacWindowCard>
                </FadeIn>
            </div>
        </main>
    );
}
