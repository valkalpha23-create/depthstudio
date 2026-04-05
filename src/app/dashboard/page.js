'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardNav from '@/components/dashboard/DashboardNav';
import ProjectCard from '@/components/dashboard/ProjectCard';
import NewProjectModal from '@/components/dashboard/NewProjectModal';
import Button from '@/components/ui/Button';
import { getUser, getAllProjects, deleteProject, createProject, saveProject } from '@/lib/storage';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser]       = useState(null);
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Auth guard + load data
  useEffect(() => {
    const u = getUser();
    if (!u) { router.push('/login'); return; }
    setUser(u);
    setProjects(getAllProjects());
  }, [router]);

  function handleCreate(name, templateId) {
    const project = createProject(name, templateId);
    setProjects(getAllProjects());
    router.push(`/editor/${project.id}`);
  }

  function handleDelete(id) {
    deleteProject(id);
    setProjects(getAllProjects());
    setDeleteId(null);
  }

  function refreshProjects() {
    setProjects(getAllProjects());
  }

  if (!user) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-ds-bg">
      <DashboardNav user={user} />

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10"
        >
          <div>
            <h1 className="font-display text-3xl font-bold text-ds-text">
              My Projects
            </h1>
            <p className="text-ds-muted mt-1">
              {projects.length === 0
                ? 'No projects yet — create your first!'
                : `${projects.length} project${projects.length !== 1 ? 's' : ''}`}
            </p>
          </div>
          <Button onClick={() => setShowModal(true)} size="lg" className="shadow-glow">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Project
          </Button>
        </motion.div>

        {/* Projects grid */}
        {projects.length === 0 ? (
          <EmptyState onNew={() => setShowModal(true)} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <AnimatePresence>
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onDelete={(id) => setDeleteId(id)}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* New project modal */}
      {showModal && (
        <NewProjectModal onClose={() => setShowModal(false)} onCreate={handleCreate} />
      )}

      {/* Delete confirm */}
      {deleteId && (
        <ConfirmDelete
          onConfirm={() => handleDelete(deleteId)}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}

function EmptyState({ onNew }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-32 text-center"
    >
      <div className="text-6xl mb-6">🌐</div>
      <h2 className="font-display text-2xl font-bold text-ds-text mb-2">
        Your Canvas Awaits
      </h2>
      <p className="text-ds-muted max-w-sm mb-8 leading-relaxed">
        Create your first project and start building immersive 3D websites in minutes.
      </p>
      <Button onClick={onNew} size="lg" className="shadow-glow">
        Create Your First Project →
      </Button>
    </motion.div>
  );
}

function ConfirmDelete({ onConfirm, onCancel }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(8,11,18,0.85)', backdropFilter: 'blur(8px)' }}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="glass-strong border border-ds-border rounded-2xl p-6 max-w-sm w-full text-center"
      >
        <div className="text-4xl mb-4">⚠️</div>
        <h3 className="font-bold text-ds-text mb-2">Delete Project?</h3>
        <p className="text-ds-muted text-sm mb-6">This action cannot be undone. All project data will be permanently lost.</p>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={onCancel} className="flex-1">Cancel</Button>
          <Button variant="danger" onClick={onConfirm} className="flex-1">Delete</Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-ds-bg flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-ds-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-ds-muted text-sm">Loading workspace…</p>
      </div>
    </div>
  );
}
