'use client';
import { motion } from 'framer-motion';

const variants = {
  primary: `
    bg-gradient-to-r from-ds-accent to-ds-accent2
    text-white font-semibold
    hover:shadow-glow hover:scale-105
    active:scale-95
  `,
  secondary: `
    glass border border-ds-border
    text-ds-text font-medium
    hover:border-ds-accent/50 hover:shadow-glow
    active:scale-95
  `,
  ghost: `
    bg-transparent border border-ds-border/50
    text-ds-muted font-medium
    hover:text-ds-text hover:border-ds-border
    active:scale-95
  `,
  danger: `
    bg-red-500/10 border border-red-500/30
    text-red-400 font-medium
    hover:bg-red-500/20 hover:border-red-500/50
    active:scale-95
  `,
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-md',
  md: 'px-5 py-2.5 text-sm rounded-lg',
  lg: 'px-8 py-3.5 text-base rounded-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileHover={{ scale: disabled ? 1 : 1.03 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      disabled={disabled}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center gap-2
        transition-all duration-200 cursor-pointer
        disabled:opacity-40 disabled:cursor-not-allowed
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
}
