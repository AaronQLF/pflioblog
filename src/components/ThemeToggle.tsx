"use client";

import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="retro-btn text-xs font-mono py-1 px-2.5 flex items-center gap-1.5"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title="Toggle CRT Matrix / Windows 95 Theme"
    >
      <span>{theme === 'light' ? '🌙' : '☀️'}</span>
      <span className="font-bold">{theme === 'light' ? 'CRT Mode' : 'Win95'}</span>
    </button>
  );
};

export default ThemeToggle;
