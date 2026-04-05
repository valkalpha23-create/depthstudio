// src/lib/storage.js
// All project data is saved to localStorage for MVP (no backend needed)

const PROJECTS_KEY = 'depthstudio_projects';
const USER_KEY     = 'depthstudio_user';

// ─── User / Auth ────────────────────────────────────────────────────────────

export function saveUser(user) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getUser() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function removeUser() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(USER_KEY);
}

// ─── Projects ────────────────────────────────────────────────────────────────

export function getAllProjects() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getProject(id) {
  return getAllProjects().find((p) => p.id === id) || null;
}

export function saveProject(project) {
  const projects = getAllProjects();
  const idx = projects.findIndex((p) => p.id === project.id);
  const updated = { ...project, updatedAt: new Date().toISOString() };
  if (idx >= 0) {
    projects[idx] = updated;
  } else {
    projects.unshift(updated);
  }
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  return updated;
}

export function deleteProject(id) {
  const projects = getAllProjects().filter((p) => p.id !== id);
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function createProject(name, templateId = 'blank') {
  const { v4: uuidv4 } = require('uuid');
  const { getTemplate } = require('./templates');
  const template = getTemplate(templateId);
  const project = {
    id:         uuidv4(),
    name,
    templateId,
    sections:   template.sections,
    theme: {
      primaryColor:   '#00d4ff',
      secondaryColor: '#7c3aed',
      bgColor:        '#080b12',
      textColor:      '#e2e8f0',
      font:           'Inter',
    },
    published:  false,
    createdAt:  new Date().toISOString(),
    updatedAt:  new Date().toISOString(),
  };
  saveProject(project);
  return project;
}
