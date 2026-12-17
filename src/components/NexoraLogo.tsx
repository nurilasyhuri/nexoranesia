'use client';

import React from 'react';
import Link from 'next/link';

interface NexoraIconProps {
  className?: string;
  size?: number;
}

export const NexoraIcon: React.FC<NexoraIconProps> = ({
  className = 'w-9 h-9',
  size = 192,
}) => {
  return (
    <img
      src="/icon-192.png"
      alt=""
      width={size}
      height={size}
      className={`${className} object-contain`}
      aria-hidden="true"
    />
  );
};

interface NexoraLogoProps {
  className?: string;
  iconSize?: string;
  theme?: 'dark' | 'light';
  showTagline?: boolean;
}

export const NexoraLogo: React.FC<NexoraLogoProps> = ({
  className = '',
  iconSize = 'w-9 h-9',
  theme = 'dark',
  showTagline = true,
}) => {
  const isDark = theme === 'dark';

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}
      aria-label="NEXORANESIA Home"
    >
      <NexoraIcon className={`${iconSize} shrink-0 transition-transform duration-200 group-hover:scale-105`} />
      <div className="flex flex-col text-left">
        <span
          className={`font-heading font-extrabold text-xl sm:text-2xl tracking-tight leading-none transition-colors ${
            isDark
              ? 'text-white group-hover:text-[#FF7A3D]'
              : 'text-[#3A1E1A] group-hover:text-[#FF7A3D]'
          }`}
        >
          NEXORA<span className="text-[#FF7A3D]">NESIA</span>
        </span>
        {showTagline && (
          <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.18em] font-bold text-[#FF7A3D] mt-1">
            Indonesia's Next Era of Innovation
          </span>
        )}
      </div>
    </Link>
  );
};
