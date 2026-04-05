'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Button from '../ui/Button';

// Dynamically import Three.js scene to prevent SSR errors
const HeroScene = dynamic(() => import('../three/HeroScene'), { ssr: false });

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-ds-bg/40 via-transparent to-ds-bg pointer-events-none" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-ds-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-ds-accent2/5 blur-3xl pointer-events-none" />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-24 pb-12"
      >
        {/* Badge */}
        <motion.div variants={item} className="inline-flex items-center gap-2 mb-8">
          <span className="glass border border-ds-accent/30 text-ds-accent text-xs font-mono px-4 py-1.5 rounded-full tracking-widest uppercase">
            ✦ Next-Gen Website Builder
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
        >
          Build Websites
          <br />
          <span className="gradient-text">In 3D Space</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          variants={item}
          className="text-lg md:text-xl text-ds-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          DepthStudio lets you design and launch immersive, interactive websites with 3D elements — zero code required. The future of web creation is here.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/signup">
            <Button size="lg" className="min-w-[200px] shadow-glow-lg">
              <span>Start Building Free</span>
              <span>→</span>
            </Button>
          </Link>
          <a href="#preview">
            <Button variant="secondary" size="lg" className="min-w-[160px]">
              See It In Action
            </Button>
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={item}
          className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto"
        >
          {[
            { value: '10K+', label: 'Sites Built' },
            { value: '3D',   label: 'Native Objects' },
            { value: 'Free', label: 'To Start' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-2xl font-bold text-ds-accent">{s.value}</div>
              <div className="text-xs text-ds-muted mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ds-bg to-transparent pointer-events-none z-10" />
    </section>
  );
}
