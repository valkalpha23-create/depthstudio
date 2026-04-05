'use client';
import dynamic from 'next/dynamic';

const ThreeScene = dynamic(() => import('@/components/three/ThreeScene'), {
  ssr: false,
  loading: () => (
    <div className="h-64 flex items-center justify-center text-ds-muted text-sm">
      Loading 3D…
    </div>
  ),
});

/* ─── Hero ─────────────────────────────────────────────────────────── */
export function HeroSection({ data }) {
  return (
    <section
      className="relative min-h-[70vh] flex items-center justify-center text-center px-8 py-20"
      style={{ backgroundColor: data.bgColor, color: data.textColor }}
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${data.textColor}08 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {data.show3D && (
          <div className="mb-8">
            <ThreeScene objectType="torusknot" accentColor="#00d4ff" height={200} stars={false} interactive={false} />
          </div>
        )}
        <h1
          className="font-display text-5xl md:text-6xl font-bold leading-tight mb-5"
          style={{ color: data.textColor }}
        >
          {data.heading}
        </h1>
        <p className="text-lg mb-8 max-w-xl mx-auto opacity-80">{data.subheading}</p>
        {data.ctaText && (
          <a
            href={data.ctaLink || '#'}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold transition-all duration-200 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)', color: '#fff' }}
          >
            {data.ctaText} →
          </a>
        )}
      </div>
    </section>
  );
}

/* ─── Features ─────────────────────────────────────────────────────── */
export function FeaturesSection({ data }) {
  return (
    <section className="py-20 px-8" style={{ backgroundColor: data.bgColor, color: data.textColor }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-4xl font-bold text-center mb-14">{data.heading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(data.items || []).map((item, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 border text-center"
              style={{
                background: 'rgba(255,255,255,0.03)',
                borderColor: 'rgba(255,255,255,0.08)',
              }}
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-sm opacity-70 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── About ─────────────────────────────────────────────────────────── */
export function AboutSection({ data }) {
  return (
    <section className="py-20 px-8" style={{ backgroundColor: data.bgColor, color: data.textColor }}>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-display text-4xl font-bold mb-6">{data.heading}</h2>
          <p className="text-lg opacity-80 leading-relaxed">{data.body}</p>
        </div>
        {data.image && (
          <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            <img src={data.image} alt={data.heading} className="w-full h-72 object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Gallery ───────────────────────────────────────────────────────── */
export function GallerySection({ data }) {
  return (
    <section className="py-20 px-8" style={{ backgroundColor: data.bgColor, color: data.textColor }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-4xl font-bold text-center mb-12">{data.heading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {(data.items || []).map((item, i) => (
            <div
              key={i}
              className="group rounded-2xl overflow-hidden border"
              style={{ borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="text-xs text-white/60 font-mono">{item.category}</span>
                  <p className="text-white font-semibold">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ───────────────────────────────────────────────────────── */
export function ContactSection({ data }) {
  return (
    <section className="py-20 px-8" style={{ backgroundColor: data.bgColor, color: data.textColor }}>
      <div className="max-w-xl mx-auto text-center">
        <h2 className="font-display text-4xl font-bold mb-4">{data.heading}</h2>
        <p className="opacity-70 mb-10">{data.subheading}</p>
        <div className="rounded-2xl p-8 border space-y-4" style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)' }}>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded-xl text-sm"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'inherit' }}
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-xl text-sm"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'inherit' }}
          />
          <textarea
            rows={4}
            placeholder="Your message..."
            className="w-full px-4 py-3 rounded-xl text-sm resize-none"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'inherit' }}
          />
          <button
            className="w-full py-3.5 rounded-xl font-semibold transition-all hover:opacity-90"
            style={{ background: data.buttonColor || '#00d4ff', color: '#000' }}
          >
            {data.buttonText || 'Send Message'}
          </button>
        </div>
        {data.email && (
          <p className="mt-6 text-sm opacity-50">Or email us at <a href={`mailto:${data.email}`} className="underline">{data.email}</a></p>
        )}
      </div>
    </section>
  );
}

/* ─── 3D Scene ──────────────────────────────────────────────────────── */
export function ThreeSceneSection({ data }) {
  return (
    <section className="py-20 px-8" style={{ backgroundColor: data.bgColor }}>
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className="font-display text-4xl font-bold mb-8"
          style={{ color: data.accentColor || '#00d4ff' }}
        >
          {data.heading}
        </h2>
        <div className="rounded-2xl overflow-hidden border" style={{ borderColor: `${data.accentColor}30` }}>
          <ThreeScene
            objectType={data.objectType || 'torusknot'}
            accentColor={data.accentColor || '#00d4ff'}
            height={420}
            stars
            interactive
          />
        </div>
        <p className="mt-5 text-sm opacity-40" style={{ color: data.accentColor }}>
          Click and drag to interact
        </p>
      </div>
    </section>
  );
}

/* ─── Dispatcher ────────────────────────────────────────────────────── */
export default function SectionRenderer({ section }) {
  const { type, data } = section;
  switch (type) {
    case 'hero':       return <HeroSection       data={data} />;
    case 'features':   return <FeaturesSection   data={data} />;
    case 'about':      return <AboutSection      data={data} />;
    case 'gallery':    return <GallerySection    data={data} />;
    case 'contact':    return <ContactSection    data={data} />;
    case 'threescene': return <ThreeSceneSection data={data} />;
    default:           return null;
  }
}
