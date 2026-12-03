"use client";

import React from 'react';

const LivelyCloudBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Retro Dither / Grid Texture */}
      <div
        className="absolute inset-0 opacity-20 dark:opacity-25"
        style={{
          backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
        }}
      />

      {/* Classic CRT Scanline effect in Dark Mode */}
      <div
        className="absolute inset-0 hidden dark:block opacity-15 pointer-events-none"
        style={{
          background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.4) 50%)',
          backgroundSize: '100% 4px',
        }}
      />
    </div>
  );
};

export default LivelyCloudBackground;
