'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Button from '../ui/Button';
import Link from 'next/link';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '/mo',
    desc: 'Perfect for trying out DepthStudio',
    features: ['3 projects', 'Basic templates', '1 3D object per site', 'DepthStudio subdomain', 'Community support'],
    cta: 'Start Free',
    href: '/signup',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/mo',
    desc: 'For creators who mean business',
    features: ['Unlimited projects', 'All premium templates', 'Unlimited 3D objects', 'Custom domains', 'Priority support', 'Analytics dashboard', 'White-label exports'],
    cta: 'Get Pro',
    href: '/signup',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Studio',
    price: '$49',
    period: '/mo',
    desc: 'For agencies and teams',
    features: ['Everything in Pro', 'Team collaboration', 'API access', 'Custom 3D models', 'Dedicated support', 'SLA guarantee', 'Source code export'],
    cta: 'Contact Sales',
    href: '/signup',
    highlight: false,
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-ds-accent font-mono text-sm tracking-widest uppercase">
            — Pricing —
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-4">
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-ds-muted text-lg">Start free. Upgrade when you're ready.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className={`
                relative rounded-2xl p-6 border transition-all duration-300
                ${plan.highlight
                  ? 'border-ds-accent/50 bg-gradient-to-b from-ds-accent/10 to-ds-surface shadow-glow'
                  : 'border-ds-border bg-ds-surface hover:border-ds-border/80'}
              `}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-ds-accent to-ds-accent2 text-white text-xs font-bold px-4 py-1 rounded-full">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display font-bold text-xl text-ds-text mb-1">{plan.name}</h3>
                <p className="text-ds-muted text-sm mb-4">{plan.desc}</p>
                <div className="flex items-end gap-1">
                  <span className="font-display text-4xl font-bold text-ds-text">{plan.price}</span>
                  <span className="text-ds-muted mb-1">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ds-muted">
                    <span className="text-ds-accent">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link href={plan.href}>
                <Button variant={plan.highlight ? 'primary' : 'secondary'} className="w-full">
                  {plan.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
