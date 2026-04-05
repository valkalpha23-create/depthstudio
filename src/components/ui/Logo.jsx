'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Logo({ size = 'md', href = '/' }) {
  const sizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
    xl: 'text-5xl',
  };

  return (
    <Link href={href} className="inline-flex items-center gap-2 no-underline">
      <motion.div
        whileHover={{ rotate: 180 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="relative w-8 h-8 flex-shrink-0"
      >
        {/* Cube icon */}
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="cubeGrad" x1="0" y1="0" x2="32" y2="32">
              <stop offset="0%" stopColor="#00d4ff" />
              <stop offset="50%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
          <path
            d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
            stroke="url(#cubeGrad)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M16 2L16 30M4 9L28 23M28 9L4 23"
            stroke="url(#cubeGrad)"
            strokeWidth="0.8"
            opacity="0.4"
          />
          <circle cx="16" cy="16" r="3" fill="url(#cubeGrad)" opacity="0.8" />
        </svg>
      </motion.div>
      <span className={`font-display font-bold tracking-wider ${sizes[size]}`}>
        <span className="gradient-text">DEPTH</span>
        <span className="text-ds-text/80">STUDIO</span>
      </span>
    </Link>
  );
}
