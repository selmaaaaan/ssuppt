import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const StarSpark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
  </svg>
);

export const LimeArrowDisc: React.FC<{
  size?: 'sm' | 'md';
  inverted?: boolean;
  className?: string;
}> = ({ size = 'md', inverted = false, className = '' }) => {
  const dims = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const iconDims = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full shrink-0 transition-transform duration-200 ${dims} ${
        inverted ? 'bg-[#16171B] text-[#CDF22B]' : 'bg-[#CDF22B] text-[#16171B]'
      } ${className}`}
      aria-hidden="true"
    >
      <ArrowUpRight className={iconDims} strokeWidth={2.4} />
    </span>
  );
};
