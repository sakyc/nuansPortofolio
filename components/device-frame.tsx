'use client';

import React from 'react';

interface DeviceFrameProps {
  type: 'macbook' | 'iphone';
  image: string;
  className?: string;
}

export function DeviceFrame({ type, image, className = '' }: DeviceFrameProps) {
  if (type === 'macbook') {
    return (
      <div className={`relative w-full max-w-4xl ${className}`}>
        {/* MacBook Frame */}
        <div className="relative">
          {/* Screen */}
          <div className="bg-black rounded-t-3xl p-3 shadow-2xl border border-gray-800">
            <img
              src={image}
              alt="MacBook screen"
              className="w-full rounded-lg"
            />
          </div>
          
          {/* Notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-black rounded-b-lg" />
          
          {/* Bottom bezels */}
          <div className="bg-gradient-to-b from-gray-300 via-gray-200 to-gray-100 h-8 rounded-b-3xl shadow-2xl">
            <div className="h-1.5 bg-gradient-to-b from-gray-400 to-gray-300 rounded-b-3xl flex items-center justify-center">
              <div className="w-24 h-0.5 bg-gray-500 rounded-full opacity-50" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'iphone') {
    return (
      <div className={`relative w-full max-w-sm mx-auto ${className}`}>
        {/* iPhone Frame */}
        <div className="relative">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-3xl z-20" />
          
          {/* Body and Screen */}
          <div className="bg-black rounded-3xl p-3 shadow-2xl border-8 border-black">
            <img
              src={image}
              alt="iPhone screen"
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}
