import React from 'react';

interface EditorialFrameProps {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  borderColor?: string;
}

export const EditorialFrame: React.FC<EditorialFrameProps> = ({
  children,
  className = '',
  padding = 'p-4 sm:p-6',
  borderColor = 'border-[#A88A4A]/30',
}) => {
  return (
    <div className={`relative border ${borderColor} ${padding} ${className}`}>
      {/* Subtle Corner Tick Marks */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#A88A4A]/60 pointer-events-none" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#A88A4A]/60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#A88A4A]/60 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#A88A4A]/60 pointer-events-none" />

      {children}
    </div>
  );
};
