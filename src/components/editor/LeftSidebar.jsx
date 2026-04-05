'use client';
import { useState } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { SECTION_TYPES } from '@/lib/templates';

const TABS = ['Sections', 'Layers'];

export default function LeftSidebar({ sections, onAddSection, onSelectSection, selectedId, onReorder }) {
  const [tab, setTab] = useState('Layers');

  return (
    <aside className="w-60 flex-shrink-0 glass-strong border-r border-ds-border flex flex-col h-full">
      {/* Tabs */}
      <div className="flex border-b border-ds-border flex-shrink-0">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-3 text-xs font-medium tracking-wide uppercase transition-colors
              ${tab === t
                ? 'text-ds-accent border-b-2 border-ds-accent'
                : 'text-ds-muted hover:text-ds-text border-b-2 border-transparent'
              }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {tab === 'Sections' ? (
          // Add section components
          <div className="p-3 space-y-2">
            <p className="text-xs text-ds-muted uppercase tracking-widest px-2 py-1">
              Click to add
            </p>
            {SECTION_TYPES.map((s) => (
              <motion.button
                key={s.type}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onAddSection(s.type)}
                className="w-full flex items-center gap-3 p-2.5 rounded-xl text-left glass border border-ds-border/50 hover:border-ds-accent/40 hover:bg-ds-accent/5 transition-all duration-200 group"
              >
                <span className="text-xl flex-shrink-0">{s.icon}</span>
                <div>
                  <div className="text-xs font-semibold text-ds-text group-hover:text-ds-accent transition-colors">
                    {s.label}
                  </div>
                  <div className="text-xs text-ds-muted leading-tight mt-0.5">{s.description}</div>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          // Layers / section order
          <div className="p-3">
            <p className="text-xs text-ds-muted uppercase tracking-widest px-2 py-1 mb-2">
              Drag to reorder
            </p>
            {sections.length === 0 ? (
              <div className="text-center py-8 text-ds-muted text-xs">
                <p className="text-2xl mb-2">📄</p>
                No sections yet.
                <br />Switch to "Sections" tab to add some.
              </div>
            ) : (
              <Reorder.Group
                axis="y"
                values={sections}
                onReorder={onReorder}
                className="space-y-1.5"
              >
                {sections.map((section) => (
                  <LayerItem
                    key={section.id}
                    section={section}
                    isSelected={selectedId === section.id}
                    onSelect={() => onSelectSection(section.id)}
                  />
                ))}
              </Reorder.Group>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}

function LayerItem({ section, isSelected, onSelect }) {
  const def = SECTION_TYPES.find((s) => s.type === section.type);

  return (
    <Reorder.Item
      value={section}
      className={`
        flex items-center gap-2.5 p-2.5 rounded-xl cursor-pointer border transition-all duration-200
        ${isSelected
          ? 'border-ds-accent/50 bg-ds-accent/10 text-ds-accent'
          : 'border-ds-border/40 text-ds-muted hover:text-ds-text hover:border-ds-border hover:bg-ds-surface'}
      `}
      onClick={onSelect}
      whileHover={{ x: 2 }}
    >
      {/* Drag handle */}
      <svg className="w-3 h-3 flex-shrink-0 drag-handle opacity-40" fill="currentColor" viewBox="0 0 20 20">
        <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z"/>
      </svg>
      <span className="text-base">{def?.icon || '📄'}</span>
      <span className="text-xs font-medium truncate flex-1">{def?.label || section.type}</span>
    </Reorder.Item>
  );
}
