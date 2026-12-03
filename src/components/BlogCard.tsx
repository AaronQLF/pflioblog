"use client";

import Link from 'next/link';
import { BlogPostMeta } from '@/lib/blog';
import MacWindowCard from './MacWindowCard';

interface BlogCardProps {
    posts: BlogPostMeta[];
}

export default function BlogCard({ posts }: BlogCardProps) {
    return (
        <MacWindowCard title="C:\WRITING\INDEX.HTM" actionText={`${posts.length} POSTS FOUND`}>
            <div className="flex items-baseline justify-between mb-4 pb-2 border-b-2 border-b-[#808080] border-t border-t-white">
                <div>
                    <span className="text-[10px] font-mono font-bold text-[#000080] dark:text-[#33ff33] block uppercase tracking-wider">
                        ★ DISPATCHES &amp; ARTICLES ★
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold font-serif mb-0">Recent Writing</h2>
                </div>
                <Link
                    href="/blog"
                    className="retro-btn text-xs font-mono"
                >
                    View All Posts ({posts.length}) &rarr;
                </Link>
            </div>

            {posts.length === 0 ? (
                <p className="text-sm font-serif">No posts found in directory.</p>
            ) : (
                <div className="space-y-3 font-serif">
                    {posts.slice(0, 5).map((post, idx) => (
                        <div key={post.slug} className="p-2 retro-inset bg-white dark:bg-black">
                            <div className="flex flex-wrap items-center justify-between text-xs font-mono text-[#555555] dark:text-[#00aa00] mb-1 gap-2">
                                <span className="font-bold">
                                    [{idx + 1}] {new Date(post.date).toLocaleDateString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        year: 'numeric',
                                    })}
                                </span>
                                {post.series && (
                                    <span className="px-1.5 py-0.2 bg-[#000080] text-white dark:bg-[#005500] text-[10px] font-mono">
                                        {post.series} #{post.seriesOrder}
                                    </span>
                                )}
                            </div>
                            <h3 className="text-base font-bold text-[#0000ee] dark:text-[#00ffff] hover:underline leading-snug mb-1">
                                <Link href={`/blog/${post.slug}`}>
                                    {post.title}
                                </Link>
                            </h3>
                            {post.excerpt && (
                                <p className="text-xs text-black dark:text-[#33ff33] line-clamp-2 font-serif">
                                    {post.excerpt}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </MacWindowCard>
    );
}
