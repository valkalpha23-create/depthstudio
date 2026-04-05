'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';
import { saveUser } from '@/lib/storage';

// Simple mock auth — replace with Supabase in production
function mockSignup(email, password, name) {
  const users = JSON.parse(localStorage.getItem('ds_users') || '[]');
  if (users.find((u) => u.email === email)) {
    throw new Error('Email already registered');
  }
  const user = { id: crypto.randomUUID(), email, name, createdAt: new Date().toISOString() };
  users.push({ ...user, password });
  localStorage.setItem('ds_users', JSON.stringify(users));
  return user;
}

function mockLogin(email, password) {
  const users = JSON.parse(localStorage.getItem('ds_users') || '[]');
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) throw new Error('Invalid email or password');
  const { password: _pw, ...safe } = user;
  return safe;
}

export default function AuthForm({ mode = 'login' }) {
  const router = useRouter();
  const isLogin = mode === 'login';

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      let user;
      if (isLogin) {
        user = mockLogin(form.email, form.password);
      } else {
        if (!form.name.trim()) throw new Error('Name is required');
        if (form.password.length < 6) throw new Error('Password must be at least 6 characters');
        user = mockSignup(form.email, form.password, form.name);
      }
      saveUser(user);
      router.push('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-ds-bg flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ds-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-ds-accent2/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo size="md" />
          </div>
          <h1 className="font-display text-2xl font-bold text-ds-text">
            {isLogin ? 'Welcome Back' : 'Create Your Account'}
          </h1>
          <p className="text-ds-muted text-sm mt-2">
            {isLogin
              ? 'Log in to continue building'
              : 'Start building stunning 3D websites today'}
          </p>
        </div>

        {/* Card */}
        <div className="glass-strong rounded-2xl p-8 border border-ds-border">
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <Field label="Full Name" type="text" placeholder="Alex Carter" value={form.name} onChange={set('name')} />
            )}
            <Field label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
            <Field label="Password" type="password" placeholder="••••••••" value={form.password} onChange={set('password')} />

            <Button type="submit" className="w-full mt-2" size="lg" disabled={loading}>
              {loading ? 'Please wait…' : isLogin ? 'Log In' : 'Create Account'}
            </Button>
          </form>

          {/* OAuth placeholder */}
          <div className="mt-6">
            <div className="relative flex items-center">
              <div className="flex-1 border-t border-ds-border" />
              <span className="px-3 text-xs text-ds-muted">OR</span>
              <div className="flex-1 border-t border-ds-border" />
            </div>
            <button className="mt-4 w-full glass border border-ds-border rounded-xl py-2.5 text-sm text-ds-muted hover:border-ds-accent/40 hover:text-ds-text transition-all duration-200 flex items-center justify-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-ds-muted">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <Link
              href={isLogin ? '/signup' : '/login'}
              className="text-ds-accent hover:text-ds-accent/80 transition-colors"
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function Field({ label, type, placeholder, value, onChange }) {
  return (
    <div>
      <label className="block text-xs font-medium text-ds-muted mb-1.5 tracking-wide uppercase">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="
          w-full bg-ds-card border border-ds-border rounded-xl px-4 py-3
          text-ds-text placeholder-ds-muted/50 text-sm
          focus:outline-none focus:border-ds-accent/50 focus:shadow-glow
          transition-all duration-200
        "
      />
    </div>
  );
}
