"use client";

import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="mt-16 pb-12 pt-6 bg-[#c0c0c0] dark:bg-[#0a1f0a] border-t-2 border-t-white border-b-2 border-b-[#808080] text-black dark:text-[#33ff33]">
      <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
        {/* 1. Classic 3D Beveled Rule */}
        <hr className="my-4" />

        {/* 2. Retro Hit Counter */}
        <div className="flex flex-col items-center justify-center gap-1.5">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#000080] dark:text-[#33ff33]">
            ★★★ You Are Visitor Number ★★★
          </span>
          <div className="hit-counter">
            <span>0</span>
            <span>4</span>
            <span>8</span>
            <span>2</span>
            <span>1</span>
            <span>9</span>
          </div>
        </div>

        {/* 3. Montreal WebRing Box */}
        <div className="inline-block mx-auto retro-inset p-3 max-w-lg bg-[#ffffff] dark:bg-[#001100]">
          <p className="text-xs font-bold mb-2 text-black dark:text-[#33ff33]">
            🌐 This site is a proud member of the <span className="underline">Montreal Computer Science WebRing</span>.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
            <a href="#" className="retro-btn text-[11px]">❮ Previous</a>
            <a href="#" className="retro-btn text-[11px] font-bold">★ WebRing Hub ★</a>
            <a href="#" className="retro-btn text-[11px]">🎲 Random</a>
            <a href="#" className="retro-btn text-[11px]">Next ❯</a>
          </div>
        </div>

        {/* 4. Retro 88x31 Badges Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 select-none">
          <div className="retro-outset px-2 py-1 font-mono text-[10px] font-bold bg-[#000080] text-white">
            NETSCAPE 3.0 NOW!
          </div>
          <div className="retro-outset px-2 py-1 font-mono text-[10px] font-bold bg-[#ffcc00] text-black border-yellow-600">
            ⚠️ 800x600 RECOMMENDED
          </div>
          <div className="retro-outset px-2 py-1 font-mono text-[10px] font-bold bg-[#333333] text-white">
            MADE WITH NOTEPAD
          </div>
          <div className="retro-outset px-2 py-1 font-mono text-[10px] font-bold bg-[#008080] text-white">
            W3C HTML 3.2 CHECKED
          </div>
        </div>

        {/* 5. Navigation Links & Contact */}
        <div className="text-xs font-serif space-y-1">
          <p>
            Questions? Send comments via Electronic Mail to:{' '}
            <a href="mailto:haroun.guessous@mail.mcgill.ca" className="font-bold underline">
              haroun.guessous@mail.mcgill.ca
            </a>
          </p>
          <p className="text-[11px] text-[#555555] dark:text-[#00aa00]">
            Also find me on{' '}
            <a href="https://github.com/AaronQLF" target="_blank" rel="noopener noreferrer">GitHub</a> |{' '}
            <a href="https://www.goodreads.com/user/show/150192618-haroun-guessous" target="_blank" rel="noopener noreferrer">Goodreads</a> |{' '}
            <Link href="/tutorials">Tutorials</Link> |{' '}
            <Link href="/blog/galaxy">3D Post Galaxy</Link>
          </p>
          <p className="text-[11px] text-[#666666] dark:text-[#008800] pt-2">
            &copy; 1996 - 2026 Aaron (Haroun) Guessous. All Rights Reserved. Hosted on Apache/1.3.12 (Unix).
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
