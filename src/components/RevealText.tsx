import React from 'react';
import { motion, useInView } from 'framer-motion';

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  type?: 'clip' | 'fade-up' | 'tracking' | 'display';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
}

export const RevealText: React.FC<RevealTextProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.85,
  type = 'clip',
  as = 'div'
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  const Component = motion[as] as typeof motion.div;

  if (type === 'display') {
    return (
      <div ref={ref} className="overflow-hidden inline-block leading-none">
        <Component
          initial={{ y: '100%', opacity: 0 }}
          animate={isInView ? { y: '0%', opacity: 0.12 } : { y: '100%', opacity: 0 }}
          transition={{
            duration: duration * 1.2,
            delay,
            ease: [0.22, 1, 0.36, 1]
          }}
          className={`font-serif uppercase font-bold tracking-tighter select-none pointer-events-none ${className}`}
        >
          {children}
        </Component>
      </div>
    );
  }

  if (type === 'clip') {
    return (
      <div ref={ref} className="overflow-hidden inline-block leading-tight">
        <Component
          initial={{ y: '100%', opacity: 0 }}
          animate={isInView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
          transition={{
            duration,
            delay,
            ease: [0.22, 1, 0.36, 1]
          }}
          className={className}
        >
          {children}
        </Component>
      </div>
    );
  }

  if (type === 'tracking') {
    return (
      <Component
        ref={ref}
        initial={{ letterSpacing: '0.45em', opacity: 0 }}
        animate={isInView ? { letterSpacing: '0.35em', opacity: 1 } : { letterSpacing: '0.45em', opacity: 0 }}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1]
        }}
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      ref={ref}
      initial={{ y: 22, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : { y: 22, opacity: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </Component>
  );
};
