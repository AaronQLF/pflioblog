"use client";

import React, { useState } from 'react';
import Link from 'next/link';

const Header = () => {
  const [address, setAddress] = useState('http://www.harounguessous.qc.ca/~haroun/index.html');

  return (
    <header className="sticky top-0 z-50 bg-[#c0c0c0] dark:bg-[#0a1f0a] border-b-2 border-b-[#808080] dark:border-b-[#005500] shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
      {/* 1. Classic Windows/Netscape Title Bar */}
      <div className="bg-gradient-to-r from-[#000080] to-[#1084d0] dark:from-[#003300] dark:to-[#006600] px-2 py-0.5 flex items-center justify-between text-white text-xs select-none">
        <div className="flex items-center gap-1.5 font-bold">
          <span className="text-sm">🌐</span>
          <span>Netscape Navigator - [Aaron (Haroun) Guessous Personal Homepage]</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="win-btn">_</span>
          <span className="win-btn">□</span>
          <span className="win-btn font-bold">✕</span>
        </div>
      </div>

      {/* 2. Menu Bar */}
      <div className="flex items-center gap-4 px-2 py-0.5 text-xs border-b border-[#808080] dark:border-[#005500] bg-[#c0c0c0] dark:bg-[#0a1f0a] text-black dark:text-[#33ff33] font-sans select-none">
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">File</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Edit</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">View</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Go</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Bookmarks</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Options</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Directory</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">Help</span>
      </div>

      {/* 3. Toolbar Navigation Buttons */}
      <div className="px-2 py-1.5 flex flex-wrap items-center justify-between gap-1 border-b border-[#808080] dark:border-[#005500] bg-[#c0c0c0] dark:bg-[#0a1f0a]">
        <div className="flex flex-wrap items-center gap-1">
          <Link href="/" className="retro-btn text-xs">
            <span>🏠</span> <b>Home</b>
          </Link>
          <Link href={{ pathname: '/', hash: 'skills' }} className="retro-btn text-xs">
            <span>⚔️</span> Skill Tree
          </Link>
          <Link href={{ pathname: '/', hash: 'experience' }} className="retro-btn text-xs">
            <span>💼</span> Experience
          </Link>
          <Link href="/blog" className="retro-btn text-xs">
            <span>📝</span> Writing
          </Link>
          <Link href="/tutorials" className="retro-btn text-xs">
            <span>📁</span> Tutorials
          </Link>
          <Link href={{ pathname: '/', hash: 'projects' }} className="retro-btn text-xs">
            <span>🚀</span> Projects
          </Link>
          <Link href={{ pathname: '/', hash: 'reading' }} className="retro-btn text-xs">
            <span>📖</span> Reading
          </Link>
          <Link href="/blog/galaxy" className="retro-btn text-xs font-bold text-[#000080]">
            <span>🌌</span> 3D Galaxy
          </Link>
        </div>
      </div>

      {/* 4. Address Location Bar */}
      <div className="px-2 py-1 flex items-center gap-2 text-xs bg-[#c0c0c0] dark:bg-[#0a1f0a] border-b border-white dark:border-[#00aa00]">
        <span className="font-bold text-black dark:text-[#33ff33] shrink-0 font-sans">
          Location:
        </span>
        <div className="flex-1 bg-white dark:bg-black border-2 border-t-[#808080] border-l-[#808080] border-r-white border-b-white dark:border-[#005500] px-2 py-0.5">
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full bg-transparent font-mono text-xs text-black dark:text-[#33ff33] outline-hidden"
          />
        </div>
        <button
          type="button"
          onClick={() => window.location.href = '/'}
          className="retro-btn py-0.5 px-2 text-xs font-bold"
        >
          GO
        </button>
      </div>

      {/* 5. Scrolling Retro Marquee Ticker */}
      <div className="retro-marquee py-0.5 text-xs">
        <div className="retro-marquee-track">
          ★★★ WELCOME TO AARON (HAROUN) GUESSOUS&apos;S OFFICIAL WEB SITE ★★★ OPTIMIZED FOR NETSCAPE NAVIGATOR 3.0 &amp; 800x600 RESOLUTION ★★★ UNDER CONSTRUCTION ★★★ LAST UPDATED: DECEMBER 2026 ★★★
        </div>
      </div>
    </header>
  );
};

export default Header;
