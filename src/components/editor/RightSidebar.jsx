'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SECTION_TYPES } from '@/lib/templates';

export default function RightSidebar({ section, onUpdate, onDelete }) {
  if (!section) return <EmptyState />;

  const def = SECTION_TYPES.find((s) => s.type === section.type);

  function update(key, value) {
    onUpdate(section.id, { ...section.data, [key]: value });
  }

  function updateItem(index, key, value) {
    const items = [...(section.data.items || [])];
    items[index] = { ...items[index], [key]: value };
    onUpdate(section.id, { ...section.data, items });
  }

  function addItem() {
    const items = [...(section.data.items || [])];
    if (section.type === 'features') {
      items.push({ icon: '✨', title: 'New Feature', desc: 'Describe it here.' });
    } else if (section.type === 'gallery') {
      items.push({ title: 'New Item', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', category: 'Work' });
    }
    onUpdate(section.id, { ...section.data, items });
  }

  function removeItem(index) {
    const items = section.data.items.filter((_, i) => i !== index);
    onUpdate(section.id, { ...section.data, items });
  }

  return (
    <aside className="w-64 flex-shrink-0 glass-strong border-l border-ds-border flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-ds-border flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-base">{def?.icon || '📄'}</span>
          <span className="text-sm font-semibold text-ds-text">{def?.label || 'Section'}</span>
        </div>
        <button
          onClick={() => onDelete(section.id)}
          className="text-ds-muted hover:text-red-400 transition-colors p-1 rounded hover:bg-red-500/10"
          title="Delete section"
        >
          🗑️
        </button>
      </div>

      {/* Properties scroll area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">

        {/* ── Hero ── */}
        {section.type === 'hero' && (
          <>
            <TextField label="Heading" value={section.data.heading} onChange={(v) => update('heading', v)} />
            <TextField label="Subheading" value={section.data.subheading} onChange={(v) => update('subheading', v)} multiline />
            <TextField label="CTA Button Text" value={section.data.ctaText} onChange={(v) => update('ctaText', v)} />
            <TextField label="CTA Link" value={section.data.ctaLink} onChange={(v) => update('ctaLink', v)} />
            <ColorField label="Background" value={section.data.bgColor} onChange={(v) => update('bgColor', v)} />
            <ColorField label="Text Color" value={section.data.textColor} onChange={(v) => update('textColor', v)} />
            <ToggleField label="Show 3D Object" value={section.data.show3D} onChange={(v) => update('show3D', v)} />
          </>
        )}

        {/* ── Features ── */}
        {section.type === 'features' && (
          <>
            <TextField label="Section Heading" value={section.data.heading} onChange={(v) => update('heading', v)} />
            <ColorField label="Background" value={section.data.bgColor} onChange={(v) => update('bgColor', v)} />
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs text-ds-muted uppercase tracking-wide">Feature Cards</label>
                <button onClick={addItem} className="text-xs text-ds-accent hover:text-ds-accent/70 transition-colors">+ Add</button>
              </div>
              <div className="space-y-3">
                {(section.data.items || []).map((item, i) => (
                  <ItemEditor key={i} item={item} index={i} fields={['icon','title','desc']} onUpdate={updateItem} onRemove={removeItem} />
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── About ── */}
        {section.type === 'about' && (
          <>
            <TextField label="Heading" value={section.data.heading} onChange={(v) => update('heading', v)} />
            <TextField label="Body Text" value={section.data.body} onChange={(v) => update('body', v)} multiline />
            <TextField label="Image URL" value={section.data.image} onChange={(v) => update('image', v)} />
            <ColorField label="Background" value={section.data.bgColor} onChange={(v) => update('bgColor', v)} />
            <ColorField label="Text Color" value={section.data.textColor} onChange={(v) => update('textColor', v)} />
          </>
        )}

        {/* ── Gallery ── */}
        {section.type === 'gallery' && (
          <>
            <TextField label="Heading" value={section.data.heading} onChange={(v) => update('heading', v)} />
            <ColorField label="Background" value={section.data.bgColor} onChange={(v) => update('bgColor', v)} />
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs text-ds-muted uppercase tracking-wide">Gallery Items</label>
                <button onClick={addItem} className="text-xs text-ds-accent hover:text-ds-accent/70 transition-colors">+ Add</button>
              </div>
              <div className="space-y-3">
                {(section.data.items || []).map((item, i) => (
                  <ItemEditor key={i} item={item} index={i} fields={['title','image','category']} onUpdate={updateItem} onRemove={removeItem} />
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── Contact ── */}
        {section.type === 'contact' && (
          <>
            <TextField label="Heading" value={section.data.heading} onChange={(v) => update('heading', v)} />
            <TextField label="Subheading" value={section.data.subheading} onChange={(v) => update('subheading', v)} />
            <TextField label="Email" value={section.data.email} onChange={(v) => update('email', v)} />
            <TextField label="Button Text" value={section.data.buttonText} onChange={(v) => update('buttonText', v)} />
            <ColorField label="Background" value={section.data.bgColor} onChange={(v) => update('bgColor', v)} />
            <ColorField label="Button Color" value={section.data.buttonColor} onChange={(v) => update('buttonColor', v)} />
          </>
        )}

        {/* ── 3D Scene ── */}
        {section.type === 'threescene' && (
          <>
            <TextField label="Heading" value={section.data.heading} onChange={(v) => update('heading', v)} />
            <SelectField
              label="Object Type"
              value={section.data.objectType}
              onChange={(v) => update('objectType', v)}
              options={[
                { value: 'torus',       label: 'Torus Ring' },
                { value: 'torusknot',   label: 'Torus Knot' },
                { value: 'icosahedron', label: 'Icosahedron' },
              ]}
            />
            <ColorField label="Accent Color" value={section.data.accentColor} onChange={(v) => update('accentColor', v)} />
            <ColorField label="Background"   value={section.data.bgColor}     onChange={(v) => update('bgColor', v)} />
            <ToggleField label="Auto Rotate"  value={section.data.autoRotate}  onChange={(v) => update('autoRotate', v)} />
          </>
        )}
      </div>
    </aside>
  );
}

/* ─── Field sub-components ─────────────────────────────────────────── */

function TextField({ label, value, onChange, multiline }) {
  return (
    <div>
      <label className="block text-xs text-ds-muted uppercase tracking-wide mb-1.5">{label}</label>
      {multiline ? (
        <textarea
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full bg-ds-card border border-ds-border rounded-lg px-3 py-2 text-ds-text text-xs resize-none focus:outline-none focus:border-ds-accent/50 transition-colors"
        />
      ) : (
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-ds-card border border-ds-border rounded-lg px-3 py-2 text-ds-text text-xs focus:outline-none focus:border-ds-accent/50 transition-colors"
        />
      )}
    </div>
  );
}

function ColorField({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-xs text-ds-muted uppercase tracking-wide mb-1.5">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value || '#080b12'}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-lg border border-ds-border bg-transparent cursor-pointer"
        />
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-ds-card border border-ds-border rounded-lg px-3 py-2 text-ds-text text-xs font-mono focus:outline-none focus:border-ds-accent/50 transition-colors"
        />
      </div>
    </div>
  );
}

function ToggleField({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between">
      <label className="text-xs text-ds-muted uppercase tracking-wide">{label}</label>
      <button
        onClick={() => onChange(!value)}
        className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${value ? 'bg-ds-accent' : 'bg-ds-border'}`}
      >
        <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all duration-200 ${value ? 'left-5.5' : 'left-0.5'}`}
          style={{ left: value ? '22px' : '2px' }}
        />
      </button>
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-xs text-ds-muted uppercase tracking-wide mb-1.5">{label}</label>
      <select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-ds-card border border-ds-border rounded-lg px-3 py-2 text-ds-text text-xs focus:outline-none focus:border-ds-accent/50 transition-colors"
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function ItemEditor({ item, index, fields, onUpdate, onRemove }) {
  return (
    <div className="border border-ds-border rounded-xl p-3 space-y-2 bg-ds-card">
      <div className="flex items-center justify-between">
        <span className="text-xs text-ds-muted font-mono">Item {index + 1}</span>
        <button onClick={() => onRemove(index)} className="text-ds-muted hover:text-red-400 text-xs transition-colors">✕</button>
      </div>
      {fields.map((f) => (
        <div key={f}>
          <label className="block text-xs text-ds-muted capitalize mb-1">{f}</label>
          <input
            type="text"
            value={item[f] || ''}
            onChange={(e) => onUpdate(index, f, e.target.value)}
            className="w-full bg-ds-surface border border-ds-border rounded-lg px-2 py-1.5 text-ds-text text-xs focus:outline-none focus:border-ds-accent/50 transition-colors"
          />
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <aside className="w-64 flex-shrink-0 glass-strong border-l border-ds-border flex items-center justify-center h-full">
      <div className="text-center px-6">
        <p className="text-3xl mb-3">👆</p>
        <p className="text-xs text-ds-muted leading-relaxed">
          Click any section on the canvas to edit its properties here.
        </p>
      </div>
    </aside>
  );
}
