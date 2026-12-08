import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import FadeIn from '@/components/FadeIn';
import MacWindowCard from '@/components/MacWindowCard';
import BlogContent from '@/components/BlogContent';
import {
    getAllTutorialParams,
    getTutorialBySlug,
    getTutorialFolder,
} from '@/lib/tutorials';

export async function generateStaticParams() {
    return getAllTutorialParams();
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ folder: string; slug: string }>;
}) {
    const { folder: folderSlug, slug } = await params;
    const tutorial = getTutorialBySlug(folderSlug, slug);
    const folder = getTutorialFolder(folderSlug);
    if (!tutorial) return {};
    return {
        title: `${tutorial.title} | ${folder?.title ?? folderSlug} Tutorials`,
        description: tutorial.excerpt,
    };
}

export default async function TutorialDetailPage({
    params,
}: {
    params: Promise<{ folder: string; slug: string }>;
}) {
    const { folder: folderSlug, slug } = await params;
    const folder = getTutorialFolder(folderSlug);
    const tutorial = getTutorialBySlug(folderSlug, slug);
    if (!folder || !tutorial) notFound();

    const currentIndex = folder.tutorials.findIndex((t) => t.slug === slug);
    const prevTutorial = currentIndex > 0 ? folder.tutorials[currentIndex - 1] : null;
    const nextTutorial =
        currentIndex >= 0 && currentIndex < folder.tutorials.length - 1
            ? folder.tutorials[currentIndex + 1]
            : null;

    const dosFilePath = `C:\\TUTORIALS\\${folder.slug.toUpperCase()}\\${tutorial.slug}.md`;

    return (
        <main className="min-h-screen pb-16">
            <Header />
            <div className="container mt-6 sm:mt-8 max-w-4xl">
                {/* Breadcrumb bar */}
                <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs">
                    <Link href="/tutorials" className="retro-btn text-xs">
                        📁 C:\TUTORIALS\
                    </Link>
                    <Link href={`/tutorials/${folder.slug}`} className="retro-btn text-xs">
                        &larr; Back to {folder.title}
                    </Link>
                </div>

                <FadeIn>
                    <MacWindowCard
                        title={dosFilePath}
                        actionText={`${tutorial.readingTime} min read`}
                    >
                        <header className="mb-8">
                            <div className="flex items-center gap-2 mb-3 flex-wrap">
                                <span className="px-2 py-0.5 bg-[#000080] text-white dark:bg-[#005500] dark:text-[#33ff33] font-mono text-[11px] font-bold uppercase">
                                    {folder.icon} {folder.title}
                                </span>
                                {tutorial.difficulty && (
                                    <span className="px-2 py-0.5 bg-[#ffcc00] text-black dark:bg-[#003300] dark:text-[#33ff33] border border-[#808080] dark:border-[#00aa00] font-mono text-[11px] font-bold uppercase">
                                        {tutorial.difficulty}
                                    </span>
                                )}
                                {tutorial.tags.map((tag) => (
                                    <span key={tag} className="tag text-xs">
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            {currentIndex >= 0 && (
                                <p className="text-xs font-mono text-[var(--color-accent)] dark:text-[#00ffff] mb-2 font-bold">
                                    {folder.title} · Lesson {currentIndex + 1} of {folder.tutorials.length}
                                </p>
                            )}

                            <h1 className="text-2xl sm:text-4xl font-serif font-bold mb-3 leading-tight text-[var(--color-fg)]">
                                {tutorial.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--color-muted)] pb-4 border-b border-[var(--color-border)]">
                                {tutorial.date && (
                                    <>
                                        <span>
                                            {new Date(tutorial.date).toLocaleDateString('en-US', {
                                                month: 'long',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}
                                        </span>
                                        <span>&middot;</span>
                                    </>
                                )}
                                <span>{tutorial.readingTime} min read</span>
                            </div>
                        </header>

                        <BlogContent content={tutorial.content} />

                        {(prevTutorial || nextTutorial) && (
                            <nav className="mt-12 pt-6 border-t border-[var(--color-border)]">
                                <p className="text-xs font-mono text-[var(--color-muted)] uppercase tracking-wider mb-3">
                                    More in {folder.title}
                                </p>
                                <div className="flex flex-col sm:flex-row justify-between gap-3">
                                    {prevTutorial ? (
                                        <Link
                                            href={`/tutorials/${folder.slug}/${prevTutorial.slug}`}
                                            className="retro-outset p-3 flex-1 min-w-0 no-underline hover:bg-[#d4d0c8] dark:hover:bg-[#0d300d]"
                                        >
                                            <p className="text-xs font-mono text-[var(--color-muted)] mb-1">
                                                &larr; Previous
                                            </p>
                                            <p className="text-sm font-serif font-bold text-[#0000ee] dark:text-[#00ffff] truncate mb-0">
                                                {prevTutorial.title}
                                            </p>
                                        </Link>
                                    ) : (
                                        <div className="flex-1" />
                                    )}
                                    {nextTutorial ? (
                                        <Link
                                            href={`/tutorials/${folder.slug}/${nextTutorial.slug}`}
                                            className="retro-outset p-3 flex-1 min-w-0 sm:text-right no-underline hover:bg-[#d4d0c8] dark:hover:bg-[#0d300d]"
                                        >
                                            <p className="text-xs font-mono text-[var(--color-muted)] mb-1">
                                                Next &rarr;
                                            </p>
                                            <p className="text-sm font-serif font-bold text-[#0000ee] dark:text-[#00ffff] truncate mb-0">
                                                {nextTutorial.title}
                                            </p>
                                        </Link>
                                    ) : (
                                        <div className="flex-1" />
                                    )}
                                </div>
                            </nav>
                        )}
                    </MacWindowCard>
                </FadeIn>
            </div>
        </main>
    );
}
