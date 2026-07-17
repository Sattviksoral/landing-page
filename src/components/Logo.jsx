import React from 'react';

export default function Logo({ variant = 'lockup', className = '' }) {
  const icon = (
    <svg 
      viewBox="0 0 200 200" 
      className={`fill-current ${variant === 'icon' ? className : 'w-10 h-10'}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <mask id="prime-cut">
          <rect width="200" height="200" fill="white" />
          <line x1="0" y1="185.5" x2="200" y2="65.5" stroke="black" strokeWidth="20" />
        </mask>
      </defs>
      <g mask="url(#prime-cut)">
        <path d="M 40 40 H 100 A 45 45 0 0 1 145 85 A 45 45 0 0 1 100 130 H 70 V 180 H 40 Z M 70 70 V 100 H 100 A 15 15 0 0 0 115 85 A 15 15 0 0 0 100 70 Z" />
      </g>
    </svg>
  );

  if (variant === 'icon') {
    return icon;
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {icon}
      <div className="flex flex-col justify-center leading-none text-left">
        <span className="font-display font-extrabold text-[1.1rem] tracking-tight leading-[1.1]">
          Prime
        </span>
        <span className="font-display font-extrabold text-[1.1rem] tracking-tight leading-[1.1]">
          Digital
        </span>
      </div>
    </div>
  );
}
