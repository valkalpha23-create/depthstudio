'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import GlassCard from '../ui/GlassCard';

const FEATURES = [
  {
    icon: '🌐',
    title: '3D Object Library',
    desc: 'Drop interactive Three.js objects directly onto your canvas. Torus knots, spheres, custom shapes — all GPU-accelerated.',
    color: '#00d4ff',
  },
  {
    icon: '⚡',
    title: 'Drag & Drop Editor',
    desc: 'Build entire websites by dragging sections, resizing elements, and tweaking properties in real time.',
    color: '#7c3aed',
  },
  {
    icon: '👁️',
    title: 'Live Preview',
    desc: 'See exactly how your site looks on desktop and mobile as you edit. What you see is what your visitors get.',
    color: '#f472b6',
  },
  {
    icon: '🎨',
    title: 'Theme Customizer',
    desc: 'Change colors, fonts, spacing, and gradients with a beautiful visual controls panel.',
    color: '#10b981',
  },
  {
    icon: '🚀',
    title: 'One-Click Publish',
    desc: 'Share your creation with the world instantly. Get a shareable link the moment you hit publish.',
    color: '#f59e0b',
  },
  {
    icon: '📱',
    title: 'Mobile-First',
    desc: 'Every site is automatically responsive. Preview your design across screen sizes without extra configuration.',
    color: '#ef4444',
  },
];

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
    >
      <GlassCard hover glow className="h-full group">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform group-hover:scale-110 duration-300"
          style={{ background: `${feature.color}18`, border: `1px solid ${feature.color}30` }}
        >
          {feature.icon}
        </div>
        <h3 className="font-semibold text-ds-text mb-2 group-hover:text-ds-accent transition-colors">
          {feature.title}
        </h3>
        <p className="text-sm text-ds-muted leading-relaxed">{feature.desc}</p>
        <div
          className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
          style={{ background: `linear-gradient(to right, ${feature.color}, transparent)` }}
        />
      </GlassCard>
    </motion.div>
  );
}

export default function Features() {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true });

  return (
    <section id="features" className="py-24 px-6 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-ds-accent font-mono text-sm tracking-widest uppercase">
            — What You Get —
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-4">
            Packed With <span className="gradient-text">Power</span>
          </h2>
          <p className="text-ds-muted text-lg max-w-xl mx-auto">
            Everything you need to build a stunning modern website — no plugins, no subscriptions for the basics.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
