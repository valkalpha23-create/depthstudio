import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import Features from '@/components/landing/Features';
import PreviewSection from '@/components/landing/PreviewSection';
import Pricing from '@/components/landing/Pricing';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-ds-bg">
      <Navbar />
      <Hero />
      <Features />
      <PreviewSection />
      <Pricing />

      {/* Footer */}
      <footer className="border-t border-ds-border py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo />
          <p className="text-ds-muted text-sm">
            © {new Date().getFullYear()} DepthStudio. Built with ♥ and Three.js.
          </p>
          <div className="flex gap-6 text-sm text-ds-muted">
            <Link href="/login" className="hover:text-ds-accent transition-colors">Login</Link>
            <Link href="/signup" className="hover:text-ds-accent transition-colors">Sign Up</Link>
            <a href="#features" className="hover:text-ds-accent transition-colors">Features</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
