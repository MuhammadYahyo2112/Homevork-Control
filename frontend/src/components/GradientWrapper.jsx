import React from 'react';

export default function GradientWrapper({ children, className = '' }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Animated Background Circles (same vibe as Login) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-96 h-96 bg-white/5 rounded-full filter blur-3xl opacity-40 top-10 left-10 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-white/5 rounded-full filter blur-3xl opacity-30 bottom-10 right-10 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute w-96 h-96 bg-white/5 rounded-full filter blur-3xl opacity-20 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className={`relative z-10 ${className}`}>
        {children}
      </div>
    </div>
  );
}
