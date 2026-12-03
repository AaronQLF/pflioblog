"use client";

import React from 'react';

interface MacWindowCardProps {
  title: string;
  actionText?: string;
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
}

const MacWindowCard: React.FC<MacWindowCardProps> = ({
  title,
  actionText,
  children,
  className = '',
  headerClassName = '',
}) => {
  return (
    <div className={`mac-window ${className}`}>
      {/* Retro Titlebar */}
      <div className={`mac-titlebar ${headerClassName}`}>
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-white text-xs select-none">🗔</span>
          <span className="font-sans text-xs font-bold text-white tracking-wide truncate max-w-[220px] sm:max-w-[360px] drop-shadow-xs">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {actionText && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 border border-t-[#808080] border-l-[#808080] border-r-white border-b-white text-white/90 bg-black/20 hidden sm:inline-block">
              {actionText}
            </span>
          )}
          <div className="win-dots">
            <button
              type="button"
              className="win-btn"
              title="Minimize"
              aria-label="Minimize window"
            >
              _
            </button>
            <button
              type="button"
              className="win-btn"
              title="Maximize"
              aria-label="Maximize window"
            >
              □
            </button>
            <button
              type="button"
              className="win-btn font-bold"
              title="Close"
              aria-label="Close window"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Retro Content Container */}
      <div className="p-4 sm:p-5 md:p-6 bg-[var(--color-surface)] border border-t-[#ffffff] border-l-[#ffffff] border-r-[#808080] border-b-[#808080]">
        {children}
      </div>
    </div>
  );
};

export default MacWindowCard;
