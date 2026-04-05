'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';

export default function EditorToolbar({
  project,
  onSave,
  onPublish,
  viewMode,
  setViewMode,
  saving,
}) {
  const [published, setPublished] = useState(project?.published || false);

  async function handlePublish() {
    setPublished(true);
    onPublish();
  }

  return (
    <header className="glass-strong border-b border-ds-border z-50 flex items-center justify-between px-4 h-14 flex-shrink-0">
      {/* Left */}
      <div className="flex items-center gap-3">
        <Logo size="sm" href="/dashboard" />
        <div className="w-px h-6 bg-ds-border" />
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-ds-accent animate-pulse" />
          <span className="text-sm text-ds-text font-medium truncate max-w-[160px]">
            {project?.name || 'Untitled'}
          </span>
        </div>
      </div>

      {/* Center — viewport toggle */}
      <div className="flex items-center gap-1 glass rounded-lg p-1">
        {[
          { id: 'desktop', icon: '🖥️', label: 'Desktop' },
          { id: 'tablet',  icon: '📱', label: 'Tablet'  },
          { id: 'mobile',  icon: '📲', label: 'Mobile'  },
        ].map((v) => (
          <button
            key={v.id}
            onClick={() => setViewMode(v.id)}
            title={v.label}
            className={`
              px-3 py-1.5 rounded-md text-sm transition-all duration-200
              ${viewMode === v.id
                ? 'bg-ds-accent/20 text-ds-accent border border-ds-accent/30'
                : 'text-ds-muted hover:text-ds-text'}
            `}
          >
            {v.icon}
          </button>
        ))}
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {saving && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-ds-muted font-mono flex items-center gap-1.5"
          >
            <span className="w-3 h-3 border border-ds-muted border-t-transparent rounded-full animate-spin" />
            Saving…
          </motion.span>
        )}

        <Button variant="ghost" size="sm" onClick={onSave} disabled={saving}>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          Save
        </Button>

        <Link href={`/preview/${project?.id}`} target="_blank">
          <Button variant="secondary" size="sm">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Preview
          </Button>
        </Link>

        <Button size="sm" onClick={handlePublish} className={published ? 'opacity-80' : ''}>
          {published ? '✓ Published' : '🚀 Publish'}
        </Button>
      </div>
    </header>
  );
}
