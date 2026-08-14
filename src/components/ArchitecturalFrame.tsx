import React from 'react';
import { HeritageFrame } from './HeritageFrame';
import { EditorialFrame } from './EditorialFrame';

interface ArchitecturalFrameProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'paakashala' | 'brass' | 'charcoal' | 'ivory' | 'double' | 'offset';
  cornerAccents?: boolean;
  padding?: string;
}

export const ArchitecturalFrame: React.FC<ArchitecturalFrameProps> = ({
  children,
  className = '',
  variant = 'paakashala',
  cornerAccents = true,
  padding = 'p-2.5 sm:p-3.5',
}) => {
  if (variant === 'paakashala' || variant === 'double') {
    return (
      <HeritageFrame className={className} innerPadding={padding} showCorners={cornerAccents}>
        {children}
      </HeritageFrame>
    );
  }

  if (variant === 'offset') {
    return (
      <div className={`relative ${className}`}>
        <div className="absolute -inset-2 border border-[#A88A4A]/25 pointer-events-none rounded-xs" />
        <EditorialFrame padding={padding} className="bg-transparent">
          {children}
        </EditorialFrame>
      </div>
    );
  }

  const borderColors = {
    paakashala: 'border-[#A88A4A]/35',
    brass: 'border-[#A88A4A]/35',
    charcoal: 'border-[#151513]/20',
    ivory: 'border-[#F5F0E6]/25',
    double: 'border-[#A88A4A]/35',
    offset: 'border-[#A88A4A]/35',
  };

  return (
    <EditorialFrame padding={padding} borderColor={borderColors[variant]} className={className}>
      {children}
    </EditorialFrame>
  );
};
