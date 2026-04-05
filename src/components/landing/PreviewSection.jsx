'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import dynamic from 'next/dynamic';

const ThreeScene = dynamic(() => import('../three/ThreeScene'), { ssr: false });

export default function PreviewSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="preview" className="py-24 px-6 relative overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-ds-accent/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-ds-accent2/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-ds-accent font-mono text-sm tracking-widest uppercase">
            — See It Live —
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-4">
            Real-Time <span className="gradient-text">3D Preview</span>
          </h2>
          <p className="text-ds-muted text-lg max-w-xl mx-auto">
            Every object you place is fully interactive. Spin, zoom, and explore your 3D elements right in the browser.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* 3D Preview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass rounded-2xl overflow-hidden border border-ds-accent/20"
            style={{ boxShadow: '0 0 60px rgba(0,212,255,0.1)' }}
          >
            {/* Editor chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-ds-border bg-ds-surface/50">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-3 text-xs text-ds-muted font-mono">depthstudio — preview.jsx</span>
            </div>
            <ThreeScene objectType="torusknot" accentColor="#00d4ff" height={380} />
          </motion.div>

          {/* Feature list */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            {[
              {
                icon: '🎮',
                title: 'Interactive 3D Objects',
                desc: 'Click and drag to rotate. Scroll to zoom. Full OrbitControls built in.',
              },
              {
                icon: '✨',
                title: 'Shader Materials',
                desc: 'Metallic, glass, distorted — choose from beautiful materials that catch light perfectly.',
              },
              {
                icon: '⚙️',
                title: 'Configurable Animations',
                desc: 'Set rotation speed, float intensity, auto-rotate direction from the properties panel.',
              },
              {
                icon: '📦',
                title: 'Multiple Object Types',
                desc: 'Torus, sphere, icosahedron, torus knot — more shapes coming every sprint.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex gap-4"
              >
                <span className="text-2xl flex-shrink-0 mt-1">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-ds-text mb-1">{item.title}</h3>
                  <p className="text-sm text-ds-muted leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
