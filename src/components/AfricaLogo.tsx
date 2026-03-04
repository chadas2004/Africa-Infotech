import React from 'react';

interface AfricaLogoProps {
  size?: number;
  className?: string;
}

const AfricaLogo: React.FC<AfricaLogoProps> = ({ size = 48, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Africa Infotech Logo"
    >
      {/* Background circle */}
      <circle cx="24" cy="24" r="24" fill="url(#bg-gradient)" />
      
      {/* Africa continent silhouette */}
      <path
        d="M20 8 L26 8 L30 12 L31 15 L29 17 L30 19 L33 20 L34 24 L32 28 L30 30 L28 35 L26 38 L24 40 L22 38 L20 35 L18 32 L16 30 L15 26 L13 24 L14 20 L16 18 L15 15 L17 12 Z"
        fill="url(#africa-gradient)"
        opacity="0.9"
      />
      
      {/* Circuit lines overlay */}
      <line x1="20" y1="14" x2="20" y2="20" stroke="#60efb0" strokeWidth="0.8" opacity="0.7" />
      <line x1="20" y1="20" x2="26" y2="20" stroke="#60efb0" strokeWidth="0.8" opacity="0.7" />
      <line x1="26" y1="20" x2="26" y2="28" stroke="#60efb0" strokeWidth="0.8" opacity="0.7" />
      <line x1="22" y1="28" x2="26" y2="28" stroke="#60efb0" strokeWidth="0.8" opacity="0.7" />
      
      {/* Circuit nodes */}
      <circle cx="20" cy="14" r="1.2" fill="#60efb0" opacity="0.9" />
      <circle cx="26" cy="20" r="1.2" fill="#60efb0" opacity="0.9" />
      <circle cx="22" cy="28" r="1.2" fill="#60efb0" opacity="0.9" />
      <circle cx="20" cy="20" r="0.8" fill="#ffffff" opacity="0.7" />
      
      {/* Defs */}
      <defs>
        <linearGradient id="bg-gradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient id="africa-gradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default AfricaLogo;
