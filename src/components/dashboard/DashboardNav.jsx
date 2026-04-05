'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Logo from '@/components/ui/Logo';
import { removeUser } from '@/lib/storage';

export default function DashboardNav({ user }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  function logout() {
    removeUser();
    router.push('/');
  }

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <header className="glass-strong border-b border-ds-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Logo />

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Notification dot placeholder */}
          <button className="relative w-9 h-9 glass rounded-lg flex items-center justify-center text-ds-muted hover:text-ds-text hover:border-ds-accent/30 border border-ds-border transition-all">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-ds-accent rounded-full" />
          </button>

          {/* Avatar menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2.5 glass border border-ds-border rounded-xl px-3 py-1.5 hover:border-ds-accent/30 transition-all"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-ds-accent to-ds-accent2 flex items-center justify-center text-xs font-bold text-white">
                {initials}
              </div>
              <span className="text-sm text-ds-text hidden sm:block">{user?.name || 'User'}</span>
              <svg className="w-3 h-3 text-ds-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-48 glass-strong border border-ds-border rounded-xl overflow-hidden shadow-glass"
                >
                  <div className="px-4 py-3 border-b border-ds-border">
                    <p className="text-xs text-ds-muted">Signed in as</p>
                    <p className="text-sm text-ds-text truncate">{user?.email}</p>
                  </div>
                  <div className="p-1">
                    <MenuItem icon="⚙️" label="Settings" onClick={() => setMenuOpen(false)} />
                    <MenuItem icon="🎨" label="My Sites" onClick={() => setMenuOpen(false)} />
                    <div className="border-t border-ds-border my-1" />
                    <MenuItem icon="🚪" label="Log Out" onClick={logout} danger />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}

function MenuItem({ icon, label, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-150
        ${danger
          ? 'text-red-400 hover:bg-red-500/10'
          : 'text-ds-muted hover:text-ds-text hover:bg-ds-border/30'
        }`}
    >
      <span>{icon}</span>
      {label}
    </button>
  );
}
