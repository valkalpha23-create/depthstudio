// src/lib/templates.js
// Defines starter templates with default section data

export const TEMPLATES = [
  {
    id: 'blank',
    name: 'Blank Canvas',
    description: 'Start from scratch with a clean slate.',
    preview: '⬜',
    sections: [],
  },
  {
    id: 'startup',
    name: 'Startup Launch',
    description: 'Perfect for SaaS products and tech startups.',
    preview: '🚀',
    sections: [
      {
        id: 'hero-1',
        type: 'hero',
        order: 0,
        data: {
          heading:    'Launch Your Vision Into Orbit',
          subheading: 'The all-in-one platform for modern startups. Build, ship, and scale — faster than ever.',
          ctaText:    'Get Started Free',
          ctaLink:    '#',
          bgColor:    '#080b12',
          textColor:  '#ffffff',
          show3D:     true,
        },
      },
      {
        id: 'features-1',
        type: 'features',
        order: 1,
        data: {
          heading: 'Everything You Need',
          items: [
            { icon: '⚡', title: 'Lightning Fast', desc: 'Optimized for peak performance at every scale.' },
            { icon: '🔒', title: 'Secure by Default', desc: 'Enterprise-grade security built in from day one.' },
            { icon: '🌍', title: 'Global CDN',       desc: 'Deploy to 200+ edge locations worldwide instantly.' },
          ],
          bgColor:   '#080b12',
          textColor: '#e2e8f0',
        },
      },
      {
        id: 'about-1',
        type: 'about',
        order: 2,
        data: {
          heading:  'Built for Builders',
          body:     'We understand the grind. That\'s why we built a platform that gets out of your way and lets you focus on what matters — creating something incredible.',
          image:    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop',
          bgColor:  '#0d1220',
          textColor:'#e2e8f0',
        },
      },
      {
        id: 'contact-1',
        type: 'contact',
        order: 3,
        data: {
          heading:     'Get In Touch',
          subheading:  'Have a question? We\'d love to hear from you.',
          email:       'hello@startup.com',
          bgColor:     '#080b12',
          textColor:   '#e2e8f0',
          buttonText:  'Send Message',
          buttonColor: '#00d4ff',
        },
      },
    ],
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    description: 'Showcase your work with style.',
    preview: '🎨',
    sections: [
      {
        id: 'hero-p1',
        type: 'hero',
        order: 0,
        data: {
          heading:    'Creative Designer & Developer',
          subheading: 'I craft beautiful digital experiences that people love to use.',
          ctaText:    'View My Work',
          ctaLink:    '#',
          bgColor:    '#080b12',
          textColor:  '#ffffff',
          show3D:     true,
        },
      },
      {
        id: 'gallery-p1',
        type: 'gallery',
        order: 1,
        data: {
          heading: 'Selected Work',
          items: [
            { title: 'Brand Identity', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop', category: 'Design' },
            { title: 'Web App UI',     image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop', category: 'Development' },
            { title: '3D Visuals',     image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', category: '3D' },
          ],
          bgColor:   '#0d1220',
          textColor: '#e2e8f0',
        },
      },
      {
        id: 'about-p1',
        type: 'about',
        order: 2,
        data: {
          heading:   'About Me',
          body:      'I\'m a multidisciplinary designer with 5+ years of experience creating digital products. Passionate about motion, 3D, and clean code.',
          image:     'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
          bgColor:   '#080b12',
          textColor: '#e2e8f0',
        },
      },
    ],
  },
];

export function getTemplate(id) {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}

// ─── Section type definitions ─────────────────────────────────────────────────

export const SECTION_TYPES = [
  {
    type: 'hero',
    label: 'Hero',
    icon: '🦸',
    description: 'Big headline with CTA button',
    defaultData: {
      heading:    'Your Headline Here',
      subheading: 'Add your compelling tagline to convert visitors.',
      ctaText:    'Get Started',
      ctaLink:    '#',
      bgColor:    '#080b12',
      textColor:  '#ffffff',
      show3D:     false,
    },
  },
  {
    type: 'features',
    label: 'Features',
    icon: '⚡',
    description: 'Feature cards grid',
    defaultData: {
      heading: 'Key Features',
      items: [
        { icon: '🎯', title: 'Feature One', desc: 'Describe your first amazing feature here.' },
        { icon: '🚀', title: 'Feature Two', desc: 'Describe your second amazing feature here.' },
        { icon: '💎', title: 'Feature Three', desc: 'Describe your third amazing feature here.' },
      ],
      bgColor:   '#0d1220',
      textColor: '#e2e8f0',
    },
  },
  {
    type: 'about',
    label: 'About',
    icon: '📖',
    description: 'About section with image',
    defaultData: {
      heading:   'About Us',
      body:      'Tell your story here. What makes you unique? What drives you? Let your visitors know who you are.',
      image:     'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop',
      bgColor:   '#080b12',
      textColor: '#e2e8f0',
    },
  },
  {
    type: 'gallery',
    label: 'Gallery',
    icon: '🖼️',
    description: 'Image gallery grid',
    defaultData: {
      heading: 'Our Work',
      items: [
        { title: 'Project One', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop', category: 'Design' },
        { title: 'Project Two', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop', category: 'Dev' },
        { title: 'Project Three',image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', category: '3D' },
      ],
      bgColor:   '#0d1220',
      textColor: '#e2e8f0',
    },
  },
  {
    type: 'contact',
    label: 'Contact',
    icon: '📩',
    description: 'Contact form section',
    defaultData: {
      heading:     'Contact Us',
      subheading:  'We\'d love to hear from you.',
      email:       'hello@example.com',
      bgColor:     '#080b12',
      textColor:   '#e2e8f0',
      buttonText:  'Send Message',
      buttonColor: '#00d4ff',
    },
  },
  {
    type: 'threescene',
    label: '3D Scene',
    icon: '🌐',
    description: 'Interactive 3D object',
    defaultData: {
      heading:     '3D Experience',
      objectType:  'torus',
      bgColor:     '#080b12',
      accentColor: '#00d4ff',
      autoRotate:  true,
    },
  },
];
