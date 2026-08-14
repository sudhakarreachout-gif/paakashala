import React from 'react';
import { OrnamentalCorner } from './OrnamentalCorner';

interface HeritageFrameProps {
  children: React.ReactNode;
  className?: string;
  innerPadding?: string;
  accentColor?: string;
  showCorners?: boolean;
}

export const HeritageFrame: React.FC<HeritageFrameProps> = ({
  children,
  className = '',
  innerPadding = 'p-2 sm:p-3',
  accentColor = '#A88A4A',
  showCorners = true,
}) => {
  return (
    <div className={`relative p-1.5 sm:p-2 border border-[#A88A4A]/35 bg-transparent ${className}`}>
      {/* 4 Vector Engraved Corner Accents */}
      {showCorners && (
        <>
          <OrnamentalCorner position="top-left" color={accentColor} />
          <OrnamentalCorner position="top-right" color={accentColor} />
          <OrnamentalCorner position="bottom-left" color={accentColor} />
          <OrnamentalCorner position="bottom-right" color={accentColor} />
        </>
      )}

      {/* Inner Hairline Container with 6-10px Inset Gap */}
      <div className={`relative border border-[#A88A4A]/25 overflow-hidden ${innerPadding}`}>
        {children}
      </div>
    </div>
  );
};
