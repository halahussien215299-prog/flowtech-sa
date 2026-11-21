'use client';

import React from 'react';

interface FlipCalendarIconProps {
  className?: string;
  size?: number | string;
}

export default function FlipCalendarIcon({
  className = 'w-4 h-4',
  size,
}: FlipCalendarIconProps) {
  const customStyle = size ? { width: size, height: size } : undefined;

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={customStyle}
      aria-hidden="true"
    >
      {/* Base Calendar Shell & Binder Rings */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full overflow-visible"
      >
        {/* Binder Top Rings (Elastic spring jiggle as pages flip) */}
        <g className="cal-rings-spring">
          <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2.2" />
          <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2.2" />
        </g>

        {/* Outer Calendar Frame */}
        <rect x="3" y="4" width="18" height="18" rx="2.5" />

        {/* Header Strip Line */}
        <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />

        {/* Stationary Next Month Sheet (underneath) */}
        <g opacity="0.45" stroke="none" fill="currentColor">
          <circle cx="7.5" cy="13.5" r="0.9" />
          <circle cx="12" cy="13.5" r="0.9" />
          <circle cx="16.5" cy="13.5" r="0.9" />
          <circle cx="7.5" cy="17.5" r="0.9" />
          <circle cx="12" cy="17.5" r="0.9" />
          <circle cx="16.5" cy="17.5" r="0.9" />
        </g>
      </svg>

      {/* 3D Flipping Pages Surface */}
      <div
        className="cal-perspective-container absolute inset-0 pointer-events-none"
        style={{
          top: '41.6%',
          left: '12.5%',
          right: '12.5%',
          bottom: '8.3%',
        }}
      >
        {/* Leaf 1: Current Month Page (Flips First) */}
        <div
          className="cal-page-leaf cal-flip-1 absolute inset-0 bg-current/20 backdrop-blur-[0.5px] rounded-b-[2px] border-b border-x border-current/30 flex flex-col justify-around py-[1.5px] px-[2.5px]"
        >
          <div className="flex justify-around items-center">
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
          </div>
          <div className="flex justify-around items-center">
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
          </div>
        </div>

        {/* Leaf 2: Second Month Page (Flips Second) */}
        <div
          className="cal-page-leaf cal-flip-2 absolute inset-0 bg-current/20 backdrop-blur-[0.5px] rounded-b-[2px] border-b border-x border-current/30 flex flex-col justify-around py-[1.5px] px-[2.5px]"
        >
          <div className="flex justify-around items-center">
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
          </div>
          <div className="flex justify-around items-center">
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
          </div>
        </div>

        {/* Leaf 3: Third Month Page (Flips Third) */}
        <div
          className="cal-page-leaf cal-flip-3 absolute inset-0 bg-current/20 backdrop-blur-[0.5px] rounded-b-[2px] border-b border-x border-current/30 flex flex-col justify-around py-[1.5px] px-[2.5px]"
        >
          <div className="flex justify-around items-center">
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
          </div>
          <div className="flex justify-around items-center">
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
            <span className="w-1 h-1 rounded-full bg-current opacity-90 inline-block scale-90" />
          </div>
        </div>
      </div>
    </span>
  );
}
