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
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
        }}
      />
    </div>
  );
};

export default LivelyCloudBackground;
