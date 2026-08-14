import React from 'react';

interface DiamondDividerProps {
  className?: string;
  variant?: 'brass' | 'charcoal' | 'ivory';
  size?: 'sm' | 'md' | 'lg';
}

export const DiamondDivider: React.FC<DiamondDividerProps> = ({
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
    sm: 'w-24 text-[8px]',
    md: 'w-40 text-[10px]',
    lg: 'w-64 text-xs',
  };

  return (
    <div className={`flex items-center justify-center space-x-3 my-4 ${className}`}>
      <div className={`h-px flex-1 bg-current opacity-30 ${sizes[size]}`} />
      <span className={`font-serif select-none ${colors[variant]}`}>◆</span>
      <div className={`h-px flex-1 bg-current opacity-30 ${sizes[size]}`} />
    </div>
  );
};
