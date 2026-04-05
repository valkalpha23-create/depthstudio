'use client';
import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  hover = false,
  glow = false,
  onClick,
  ...props
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      onClick={onClick}
      className={`
        glass rounded-xl p-5
        ${glow ? 'hover:shadow-glow hover:border-ds-accent/30' : ''}
        ${hover ? 'cursor-pointer' : ''}
        transition-all duration-300
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
