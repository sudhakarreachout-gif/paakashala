import React from 'react';

interface HeritageDividerProps {
  className?: string;
  variant?: 'brass' | 'charcoal' | 'ivory';
  size?: 'sm' | 'md' | 'lg';
}

export const HeritageDivider: React.FC<HeritageDividerProps> = ({
  className = '',
  variant = 'brass',
  size = 'md',
}) => {
  const colors = {
    brass: 'border-[#A88A4A]/40 text-[#A88A4A]',
    charcoal: 'border-[#151513]/25 text-[#151513]',
    ivory: 'border-[#F5F0E6]/30 text-[#F5F0E6]',
  };

  const sizes = {
    sm: 'w-24',
    md: 'w-40',
    lg: 'w-64',
  };

  const strokeColors = {
    brass: '#A88A4A',
    charcoal: '#151513',
    ivory: '#F5F0E6',
  };

  return (
    <div className={`flex items-center justify-center space-x-3 my-4 ${className}`}>
      <div className={`h-px flex-1 bg-current opacity-30 ${sizes[size]} ${colors[variant]}`} />
      
      {/* Custom Deccani Geometric Star SVG Center Motif */}
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 opacity-80"
      >
        <polygon
          points="8,1 10,6 15,8 10,10 8,15 6,10 1,8 6,6"
          fill={strokeColors[variant]}
        />
        <circle cx="8" cy="8" r="1.5" fill="#F5F0E6" opacity="0.6" />
      </svg>

      <div className={`h-px flex-1 bg-current opacity-30 ${sizes[size]} ${colors[variant]}`} />
    </div>
  );
};
