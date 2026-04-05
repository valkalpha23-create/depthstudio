'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEMPLATES } from '@/lib/templates';
import Button from '@/components/ui/Button';

export default function NewProjectModal({ onClose, onCreate }) {
  const [name, setName] = useState('');
  const [template, setTemplate] = useState('startup');
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    if (!name.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 300)); // tiny delay for UX
    onCreate(name.trim(), template);
    onClose();
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(8,11,18,0.85)', backdropFilter: 'blur(8px)' }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="w-full max-w-lg glass-strong border border-ds-border rounded-2xl overflow-hidden shadow-glass"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-ds-border">
            <h2 className="font-display font-bold text-lg text-ds-text">New Project</h2>
            <button
              onClick={onClose}
              className="text-ds-muted hover:text-ds-text transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-ds-border/30"
            >
              ✕
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Project name */}
            <div>
              <label className="block text-xs font-medium text-ds-muted mb-2 uppercase tracking-wide">
                Project Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="My Awesome Website"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                className="
                  w-full bg-ds-card border border-ds-border rounded-xl px-4 py-3
                  text-ds-text placeholder-ds-muted/40 text-sm
                  focus:outline-none focus:border-ds-accent/60 focus:shadow-glow
                  transition-all duration-200
                "
              />
            </div>

            {/* Template selection */}
            <div>
              <label className="block text-xs font-medium text-ds-muted mb-3 uppercase tracking-wide">
                Choose Template
              </label>
              <div className="grid grid-cols-3 gap-3">
                {TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTemplate(t.id)}
                    className={`
                      p-3 rounded-xl border text-left transition-all duration-200
                      ${template === t.id
                        ? 'border-ds-accent bg-ds-accent/10 shadow-glow'
                        : 'border-ds-border bg-ds-card hover:border-ds-border/80'}
                    `}
                  >
                    <div className="text-2xl mb-2">{t.preview}</div>
                    <div className="text-xs font-semibold text-ds-text">{t.name}</div>
                    <div className="text-xs text-ds-muted mt-0.5 leading-tight">{t.description}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 px-6 py-4 border-t border-ds-border">
            <Button variant="ghost" onClick={onClose} className="flex-1">Cancel</Button>
            <Button
              onClick={handleCreate}
              disabled={!name.trim() || loading}
              className="flex-1"
            >
              {loading ? 'Creating…' : 'Create Project →'}
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
