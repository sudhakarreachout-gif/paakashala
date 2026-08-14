import React from 'react';

interface OrnamentalCornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  size?: number;
  color?: string;
}

export const OrnamentalCorner: React.FC<OrnamentalCornerProps> = ({
  position,
  className = '',
  size = 16,
  color = '#A88A4A',
}) => {
  const positionStyles = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0 rotate-90',
    'bottom-right': 'bottom-0 right-0 rotate-180',
    'bottom-left': 'bottom-0 left-0 -rotate-90',
  };

  return (
    <div className={`absolute pointer-events-none z-10 ${positionStyles[position]} ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Hairline L-Bracket */}
        <path
          d="M 1 23 V 1 H 23"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="square"
          opacity="0.85"
        />
        {/* Inner Inset Fine Rule */}
        <path
          d="M 5 19 V 5 H 19"
          stroke={color}
          strokeWidth="0.8"
          strokeDasharray="2 1"
          opacity="0.5"
        />
        {/* Engraved Corner Diamond Motif */}
        <polygon
          points="8,8 10,6 12,8 10,10"
          fill={color}
          opacity="0.9"
        />
        {/* Tiny Accent Dot */}
        <circle
          cx="3"
          cy="3"
          r="1"
          fill={color}
        />
      </svg>
    </div>
  );
};
