import React from "react";

interface DLogoProps {
  className?: string;
  size?: number;
}

export const DLogo: React.FC<DLogoProps> = ({ className = "", size = 100 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`transition-all duration-300 drop-shadow-[0_0_15px_rgba(255,255,255,0.15)] ${className}`}
    >
      {/* Outer Glow Ring / Shield Background */}
      <defs>
        <linearGradient id="dGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <linearGradient id="innerDGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d1d5db" />
        </linearGradient>
      </defs>
      
      {/* Sleek Geometric Shape */}
      {/* A stylized capital letter D using angular, high-end lines */}
      <path
        d="M25 15 H55 C75 15 85 28 85 50 C85 72 75 85 55 85 H25 V15 Z"
        stroke="url(#dGrad)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M38 30 H50 C63 30 70 38 70 50 C70 62 63 70 50 70 H38 V30 Z"
        fill="url(#innerDGrad)"
      />
      
      {/* Center cutout dot for high-end feel */}
      <circle cx="50" cy="50" r="5" fill="#1e1e2e" />
    </svg>
  );
};
