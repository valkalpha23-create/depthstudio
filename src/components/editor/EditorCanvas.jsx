'use client';
import { motion, AnimatePresence } from 'framer-motion';
import SectionRenderer from './SectionRenderer';
import { SECTION_TYPES } from '@/lib/templates';

const VIEWPORT_WIDTHS = {
  desktop: '100%',
  tablet:  '768px',
  mobile:  '390px',
};

export default function EditorCanvas({
  sections,
  selectedId,
  onSelectSection,
  viewMode = 'desktop',
}) {
  const width = VIEWPORT_WIDTHS[viewMode] || '100%';

  return (
    <div className="flex-1 overflow-auto canvas-grid bg-[#050810] flex justify-center p-6">
      {/* Viewport frame */}
      <motion.div
        animate={{ width }}
        transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        className="relative min-h-full"
        style={{ maxWidth: width, width: '100%' }}
      >
        {sections.length === 0 ? (
          <EmptyCanvas />
        ) : (
          <div className="rounded-2xl overflow-hidden border border-ds-border/50 shadow-glass">
            <AnimatePresence>
              {sections
                .slice()
                .sort((a, b) => a.order - b.order)
                .map((section) => (
                  <SectionWrapper
                    key={section.id}
                    section={section}
                    isSelected={selectedId === section.id}
                    onSelect={() => onSelectSection(section.id)}
                  />
                ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </div>
  );
}

function SectionWrapper({ section, isSelected, onSelect }) {
  const def = SECTION_TYPES.find((s) => s.type === section.type);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="relative cursor-pointer group"
      onClick={onSelect}
    >
      {/* Selection outline */}
      {isSelected && (
        <motion.div
          layoutId="selection"
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            outline: '2px solid #00d4ff',
            outlineOffset: '-2px',
          }}
        >
          {/* Section type label */}
          <div className="absolute top-2 left-2 bg-ds-accent text-black text-xs font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
            <span>{def?.icon}</span>
            <span>{def?.label}</span>
          </div>
        </motion.div>
      )}

      {/* Hover highlight */}
      {!isSelected && (
        <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ outline: '1px solid rgba(0,212,255,0.3)', outlineOffset: '-1px' }}
        />
      )}

      {/* Rendered section */}
      <div className="relative z-10 pointer-events-none select-none">
        <SectionRenderer section={section} />
      </div>
    </motion.div>
  );
}

function EmptyCanvas() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[60vh] flex flex-col items-center justify-center text-center px-8 rounded-2xl border border-dashed border-ds-border"
    >
      <div className="text-6xl mb-6 animate-float">🎨</div>
      <h2 className="font-display text-2xl font-bold text-ds-text mb-3">
        Your Canvas Is Empty
      </h2>
      <p className="text-ds-muted max-w-sm leading-relaxed">
        Add sections from the <strong className="text-ds-accent">left sidebar</strong> to start building your website.
      </p>
      <div className="mt-8 flex flex-wrap gap-2 justify-center">
        {['Hero', 'Features', 'About', '3D Scene'].map((s) => (
          <span
            key={s}
            className="glass border border-ds-border text-xs text-ds-muted px-3 py-1.5 rounded-full"
          >
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
