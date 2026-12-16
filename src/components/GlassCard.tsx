import React, { useRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  variant?: 'light' | 'dark';
  sheen?: boolean;
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  variant = 'light',
  sheen = false,
  className = '',
  style,
  children,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty('--mouse-x', `${x}%`);
    cardRef.current.style.setProperty('--mouse-y', `${y}%`);
  };

  const baseClass = variant === 'dark' ? 'liquid-glass-dark' : 'liquid-glass';
  const sheenClass = sheen ? 'sheen-sweep' : '';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`${baseClass} ${sheenClass} ${className}`.trim()}
      style={{
        borderRadius: 24,
        ...style,
      }}
      {...rest}
    >
      <div style={{ position: 'relative', zIndex: 1, height: '100%' }}>
        {children}
      </div>
    </motion.div>
  );
};
