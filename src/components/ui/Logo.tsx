import React from 'react';

export function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none" className={className}>
      <defs>
        <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C6FEA" />
          <stop offset="100%" stopColor="#4F8EF7" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill="url(#brandGradient)" />
      <rect x="136" y="296" width="64" height="80" rx="16" fill="white" />
      <rect x="224" y="216" width="64" height="160" rx="16" fill="white" />
      <rect x="312" y="136" width="64" height="240" rx="16" fill="white" />
    </svg>
  );
}
