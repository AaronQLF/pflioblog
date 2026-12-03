"use client";

import React from "react";

export interface ExpandableDetailRowProps {
  title: string;
  company: string;
  period: string;
  achievements: string[];
  isOpen: boolean;
  onToggle: () => void;
  isActive?: boolean;
}

const ExpandableDetailRow: React.FC<ExpandableDetailRowProps> = ({
  title,
  company,
  period,
  achievements,
  isOpen,
  onToggle,
  isActive = false,
}) => {
  return (
    <div className="py-2.5 border-b border-b-[#808080] border-t border-t-white first:border-t-0 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full text-left flex items-start gap-2.5 group cursor-pointer"
      >
        {/* Retro [+] / [-] Toggle Indicator */}
        <span className="win-btn shrink-0 mt-0.5 select-none font-mono">
          {isOpen ? "−" : "+"}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-bold text-black dark:text-[#33ff33] group-hover:underline font-serif text-[15px]">
              {title}
            </span>
            <span className="text-xs text-[#555555] dark:text-[#00aa00] font-sans">
              @ <b>{company}</b>
            </span>
            {isActive && (
              <span className="px-1 text-[10px] font-mono bg-[#000080] text-white dark:bg-[#005500]">
                ACTIVE
              </span>
            )}
          </div>
          <div className="text-xs font-mono text-[#666666] dark:text-[#00aa00] mt-0.5">
            [{period}]
          </div>
        </div>
      </button>

      {isOpen && (
        <div className="mt-2.5 ml-6 p-2.5 retro-inset bg-white dark:bg-black text-xs font-serif leading-relaxed">
          <ul className="space-y-1.5 list-none pl-1">
            {achievements.map((a, i) => (
              <li key={i} className="flex items-start gap-2 text-black dark:text-[#33ff33]">
                <span className="text-[#000080] dark:text-[#00aa00] select-none font-bold">▪</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ExpandableDetailRow;
