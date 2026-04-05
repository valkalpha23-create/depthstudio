'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';

const TEMPLATE_ICONS = {
  blank:     '⬜',
  startup:   '🚀',
  portfolio: '🎨',
};

export default function ProjectCard({ project, onDelete }) {
  const updatedAt = new Date(project.updatedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group glass border border-ds-border rounded-2xl overflow-hidden hover:border-ds-accent/30 hover:shadow-glow transition-all duration-300"
    >
      {/* Preview thumbnail */}
      <div className="relative h-40 bg-ds-surface flex items-center justify-center overflow-hidden">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-50" />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(ellipse at center, ${project.theme?.primaryColor || '#00d4ff'} 0%, transparent 70%)`,
          }}
        />
        {/* Icon */}
        <span className="relative text-5xl">{TEMPLATE_ICONS[project.templateId] || '🌐'}</span>
        {/* Section count badge */}
        <div className="absolute top-3 right-3 glass border border-ds-border/60 text-xs text-ds-muted px-2 py-0.5 rounded-full">
          {project.sections?.length || 0} sections
        </div>
        {/* Published badge */}
        {project.published && (
          <div className="absolute top-3 left-3 bg-green-500/20 border border-green-500/30 text-green-400 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            Live
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-ds-text group-hover:text-ds-accent transition-colors truncate mb-1">
          {project.name}
        </h3>
        <p className="text-xs text-ds-muted mb-4">Updated {updatedAt}</p>

        {/* Actions */}
        <div className="flex gap-2">
          <Link href={`/editor/${project.id}`} className="flex-1">
            <Button variant="secondary" size="sm" className="w-full">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Edit
            </Button>
          </Link>
          <Link href={`/preview/${project.id}`} target="_blank">
            <Button variant="ghost" size="sm">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </Button>
          </Link>
          <Button variant="danger" size="sm" onClick={() => onDelete(project.id)}>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
