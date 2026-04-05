'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import EditorToolbar from '@/components/editor/EditorToolbar';
import LeftSidebar   from '@/components/editor/LeftSidebar';
import EditorCanvas  from '@/components/editor/EditorCanvas';
import RightSidebar  from '@/components/editor/RightSidebar';
import { getUser, getProject, saveProject } from '@/lib/storage';
import { SECTION_TYPES } from '@/lib/templates';
import { v4 as uuidv4 } from 'uuid';

export default function EditorPage() {
  const router   = useRouter();
  const { id }   = useParams();

  const [project,    setProject]    = useState(null);
  const [sections,   setSections]   = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [viewMode,   setViewMode]   = useState('desktop');
  const [saving,     setSaving]     = useState(false);
  const [loaded,     setLoaded]     = useState(false);

  const saveTimerRef = useRef(null);

  // Auth + load project
  useEffect(() => {
    const user = getUser();
    if (!user) { router.push('/login'); return; }

    const proj = getProject(id);
    if (!proj) { router.push('/dashboard'); return; }

    setProject(proj);
    setSections(proj.sections || []);
    setLoaded(true);
  }, [id, router]);

  // Auto-save after 1.5 s of inactivity
  const scheduleSave = useCallback(
    (updatedSections, updatedProject) => {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        setSaving(true);
        const toSave = { ...(updatedProject || project), sections: updatedSections || sections };
        saveProject(toSave);
        setTimeout(() => setSaving(false), 600);
      }, 1500);
    },
    [project, sections],
  );

  // ── Section operations ─────────────────────────────────────────────

  function addSection(type) {
    const def = SECTION_TYPES.find((s) => s.type === type);
    const newSection = {
      id:    uuidv4(),
      type,
      order: sections.length,
      data:  { ...def.defaultData },
    };
    const next = [...sections, newSection];
    setSections(next);
    setSelectedId(newSection.id);
    scheduleSave(next);
  }

  function updateSection(sectionId, newData) {
    const next = sections.map((s) =>
      s.id === sectionId ? { ...s, data: newData } : s
    );
    setSections(next);
    scheduleSave(next);
  }

  function deleteSection(sectionId) {
    const next = sections
      .filter((s) => s.id !== sectionId)
      .map((s, i) => ({ ...s, order: i }));
    setSections(next);
    setSelectedId(null);
    scheduleSave(next);
  }

  function reorderSections(newOrder) {
    const reindexed = newOrder.map((s, i) => ({ ...s, order: i }));
    setSections(reindexed);
    scheduleSave(reindexed);
  }

  // ── Manual save ────────────────────────────────────────────────────

  function handleSave() {
    setSaving(true);
    clearTimeout(saveTimerRef.current);
    saveProject({ ...project, sections });
    setTimeout(() => setSaving(false), 600);
  }

  // ── Publish ────────────────────────────────────────────────────────

  function handlePublish() {
    const updated = { ...project, sections, published: true };
    setProject(updated);
    saveProject(updated);
  }

  // ── Selected section ───────────────────────────────────────────────

  const selectedSection = sections.find((s) => s.id === selectedId) || null;

  if (!loaded) return <LoadingScreen />;

  return (
    <div className="h-screen flex flex-col bg-ds-bg overflow-hidden">
      {/* Top toolbar */}
      <EditorToolbar
        project={project}
        onSave={handleSave}
        onPublish={handlePublish}
        viewMode={viewMode}
        setViewMode={setViewMode}
        saving={saving}
      />

      {/* Three-panel layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar */}
        <LeftSidebar
          sections={sections}
          onAddSection={addSection}
          onSelectSection={setSelectedId}
          selectedId={selectedId}
          onReorder={reorderSections}
        />

        {/* Canvas */}
        <EditorCanvas
          sections={sections}
          selectedId={selectedId}
          onSelectSection={setSelectedId}
          viewMode={viewMode}
        />

        {/* Right sidebar */}
        <RightSidebar
          section={selectedSection}
          onUpdate={updateSection}
          onDelete={deleteSection}
        />
      </div>

      {/* Save indicator */}
      {saving && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-5 right-5 glass border border-ds-accent/30 text-ds-accent text-xs font-mono px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <span className="w-2 h-2 bg-ds-accent rounded-full animate-pulse" />
          Saving changes…
        </motion.div>
      )}
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="h-screen bg-ds-bg flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-ds-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-ds-muted text-sm font-mono">Loading editor…</p>
      </div>
    </div>
  );
}
