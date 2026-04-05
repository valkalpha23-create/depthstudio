'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import SectionRenderer from '@/components/editor/SectionRenderer';
import { getProject } from '@/lib/storage';

export default function PreviewPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loaded,  setLoaded]  = useState(false);

  useEffect(() => {
    const proj = getProject(id);
    setProject(proj);
    setLoaded(true);
  }, [id]);

  if (!loaded) return <LoadingScreen />;
  if (!project) return <NotFound />;

  const sorted = [...(project.sections || [])].sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen" style={{ backgroundColor: project.theme?.bgColor || '#080b12' }}>
      {/* Preview banner */}
      <PreviewBanner project={project} />

      {/* Rendered site */}
      <main>
        {sorted.length === 0 ? (
          <EmptySite projectId={id} />
        ) : (
          sorted.map((section) => (
            <SectionRenderer key={section.id} section={section} />
          ))
        )}
      </main>
    </div>
  );
}

function PreviewBanner({ project }) {
  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-2.5"
      style={{
        background: 'rgba(8,11,18,0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(0,212,255,0.15)',
      }}
    >
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 text-xs text-ds-accent font-mono">
          <span className="w-2 h-2 bg-ds-accent rounded-full animate-pulse" />
          Preview Mode
        </span>
        <span className="text-xs text-ds-muted">— {project.name}</span>
      </div>

      <div className="flex items-center gap-2">
        {project.published && (
          <span className="text-xs bg-green-500/20 border border-green-500/30 text-green-400 px-2.5 py-1 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
            Published
          </span>
        )}
        <Link
          href={`/editor/${project.id}`}
          className="text-xs glass border border-ds-border text-ds-muted hover:text-ds-text hover:border-ds-accent/30 px-3 py-1.5 rounded-lg transition-all"
        >
          ← Back to Editor
        </Link>
      </div>
    </motion.div>
  );
}

function EmptySite({ projectId }) {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-6 pt-16">
      <div>
        <p className="text-6xl mb-6">📄</p>
        <h1 className="font-display text-3xl font-bold text-white mb-3">No Sections Yet</h1>
        <p className="text-white/50 mb-8 max-w-sm">
          Go to the editor and add some sections to see your website come to life here.
        </p>
        <Link
          href={`/editor/${projectId}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold"
          style={{ background: 'linear-gradient(135deg,#00d4ff,#7c3aed)', color: '#fff' }}
        >
          Open Editor →
        </Link>
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-ds-bg flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-ds-accent border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen bg-ds-bg flex items-center justify-center text-center px-6">
      <div>
        <p className="text-6xl mb-4">🔍</p>
        <h1 className="font-display text-3xl font-bold text-white mb-3">Project Not Found</h1>
        <p className="text-white/50 mb-8">This project doesn't exist or has been deleted.</p>
        <Link href="/dashboard" className="text-ds-accent underline">← Back to Dashboard</Link>
      </div>
    </div>
  );
}
