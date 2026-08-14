import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface ScrollImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  objectPosition?: string;
  aspectRatio?: string;
  archCrop?: boolean;
  onClick?: () => void;
}

export const ScrollImage: React.FC<ScrollImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  objectPosition = 'center center',
  archCrop = false,
  onClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-10% 0px' });

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      className={`relative overflow-hidden ${archCrop ? 'arch-crop' : 'rounded-xs'} ${
        onClick ? 'cursor-pointer group' : ''
      } ${containerClassName}`}
    >
      {/* Stable photograph entry: once-only fade + 18px vertical settle */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full"
      >
        <motion.img
          src={src}
          alt={alt}
          style={{ objectPosition }}
          className={`${className} transition-all duration-500 ${
            onClick
              ? 'group-hover:scale-[1.015] group-hover:brightness-[1.03]'
              : 'hover:scale-[1.015] hover:brightness-[1.03]'
          }`}
        />
      </motion.div>
    </div>
  );
};
