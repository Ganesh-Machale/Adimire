export const fallbackServices = [
  {
    _id: '1',
    slug: 'web-development',
    title: 'Web & E-commerce',
    tagline: 'Fast, resilient web platforms & online storefronts engineered for scale',
    description:
      'High-speed, SEO-ready corporate websites, CMS platforms, headless e-commerce stores, and enterprise portals engineered with modern React, Node.js, and Edge CDN delivery.',
    icon: 'Globe',
    features: [
      'Corporate websites & custom web portals',
      'CMS-powered websites & headless storefronts',
      'E-commerce checkout, catalog & inventory flows',
      'Semantic SEO, Schema.org metadata & fast Core Web Vitals',
    ],
    techStack: ['React 18', 'Next.js', 'Node.js', 'Tailwind CSS', 'MongoDB'],
    category: 'Core Engineering',
  },
  {
    _id: '2',
    slug: 'mobile-app-development',
    title: 'Applications',
    tagline: 'Web applications, cross-platform mobile apps, dashboards & APIs',
    description:
      'Intuitive web applications, iOS and Android mobile experiences, real-time operational dashboards, and resilient REST/GraphQL APIs built for real-world connectivity.',
    icon: 'Smartphone',
    features: [
      'Custom web applications & admin dashboards',
      'Cross-platform iOS & Android mobile apps',
      'Offline-first state sync & biometric security',
      'Scalable REST APIs & third-party integrations',
    ],
    techStack: ['React Native', 'Flutter', 'Express', 'REST APIs', 'TypeScript'],
    category: 'Mobile Engineering',
  },
  {
    _id: '3',
    slug: 'ai-ml',
    title: 'AI & Machine Learning',
    tagline: 'Pragmatic AI workflows, retrieval pipelines & intelligent automation',
    description:
      'Production-focused LLM integrations, Retrieval-Augmented Generation (RAG), document extraction, and decision-support workflows with strict privacy boundaries.',
    icon: 'Cpu',
    features: [
      'Citation-grounded RAG pipelines & knowledge search',
      'Structured document parsing & inquiry routing',
      'Human-in-the-loop approval & audit logging',
      'Deterministic schema validation for model outputs',
    ],
    techStack: ['Python', 'FastAPI', 'LangChain', 'OpenAI / LLMs', 'Docker'],
    category: 'Intelligent Systems',
  },
  {
    _id: '4',
    slug: 'digital-growth',
    title: 'Digital Growth',
    tagline: 'Technical SEO, digital marketing, paid campaigns & conversion analytics',
    description:
      'Data-driven digital growth strategies combining technical SEO engineering, targeted paid campaigns, lead generation funnels, and measurable conversion analytics.',
    icon: 'TrendingUp',
    features: [
      'Technical SEO audit & organic search visibility',
      'Omnichannel digital marketing & paid campaigns',
      'Conversion-optimized lead generation funnels',
      'Performance analytics & attribution reporting',
    ],
    techStack: ['Google Analytics', 'Search Console', 'Meta & Google Ads', 'CRO'],
    category: 'Growth & Analytics',
  },
  {
    _id: '5',
    slug: 'ui-ux-design',
    title: 'Creative & Brand',
    tagline: 'Editorial UI/UX systems, interactive 3D interfaces & brand identity',
    description:
      'Editorial interfaces, clear information hierarchy, interactive WebGL/3D experiences, brand guidelines, brochures, and campaign creatives that elevate market trust.',
    icon: 'Palette',
    features: [
      'UI/UX design systems & interactive prototyping',
      'WebGL / Three.js 3D visual experiences',
      'Brand identity assets, brochures & pitch decks',
      'WCAG-conscious contrast & responsive layouts',
    ],
    techStack: ['Figma', 'Three.js', 'Tailwind CSS', 'Design Systems'],
    category: 'Design & Experience',
  },
  {
    _id: '6',
    slug: 'cloud-computing',
    title: 'Cloud & Support',
    tagline: 'Resilient cloud hosting, SSL security, CI/CD & 24/7 maintenance',
    description:
      'Scalable cloud setup, SSL hardening, automated backups, Docker/CI-CD pipelines, and proactive technical maintenance engineered for predictable uptime.',
    icon: 'Cloud',
    features: [
      'Cloud hosting setup (AWS, GCP, Vercel, VPS)',
      'SSL/TLS encryption, firewalls & security patching',
      'Automated daily backups & disaster recovery',
      '24/7 proactive monitoring & maintenance SLAs',
    ],
    techStack: ['AWS', 'Docker', 'GitHub Actions', 'Nginx', 'Cloudflare'],
    category: 'Cloud & Infrastructure',
  },
  {
    _id: '7',
    slug: 'saas-development',
    title: 'SaaS Development',
    tagline: 'Multi-tenant software products built for RBAC & rapid iteration',
    description:
      'End-to-end engineering of B2B and vertical SaaS platforms featuring multi-tenant isolation, role-based access control, billing architecture, and client portals.',
    icon: 'Layers',
    features: [
      'Multi-tenant architecture & data isolation',
      'Role-based access control (Admin, Editor, Client)',
      'Subscription billing & client self-service portals',
      'Audit trails & modular feature rollout',
    ],
    techStack: ['MERN Stack', 'PostgreSQL', 'Prisma', 'Stripe / Razorpay'],
    category: 'Product Engineering',
  },
  {
    _id: '8',
    slug: 'custom-software',
    title: 'Custom Software',
    tagline: 'Workflow automation, CRM/ERP & industry-specific systems',
    description:
      'Tailor-made software solutions designed to automate complex business workflows—including Real Estate, Farmer Connect, Hospital Management, Restaurant POS, and CRM/ERP.',
    icon: 'Code2',
    features: [
      'Business workflow & operations automation',
      'Custom CRM, ERP, POS & society management systems',
      'Industry platforms (Real Estate, AgriTech, Healthcare)',
      'Full source code & intellectual property ownership',
    ],
    techStack: ['Node.js', 'React', 'MongoDB', 'PostgreSQL', 'TypeScript'],
    category: 'Core Engineering',
  },
];

export const mergeServicesWithFallback = (apiServices = []) => {
  if (!Array.isArray(apiServices) || apiServices.length === 0) {
    return fallbackServices;
  }

  const byTitle = new Map();
  apiServices.forEach((s) => {
    if (s && s.title) byTitle.set(s.title.toLowerCase(), s);
  });

  const merged = fallbackServices.map((fb) => {
    const match = byTitle.get(fb.title.toLowerCase());
    if (!match) return fb;
    byTitle.delete(fb.title.toLowerCase());
    return {
      ...fb,
      ...match,
      slug: match.slug || fb.slug,
      icon: match.icon || fb.icon,
      features: Array.isArray(match.features) && match.features.length > 0 ? match.features : fb.features,
      techStack: Array.isArray(match.techStack) && match.techStack.length > 0 ? match.techStack : fb.techStack,
      category: match.category || fb.category,
    };
  });

  for (const extra of byTitle.values()) {
    merged.push({
      ...extra,
      slug: extra.slug || extra.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      techStack: Array.isArray(extra.techStack) ? extra.techStack : [],
      features: Array.isArray(extra.features) ? extra.features : [],
    });
  }

  return merged;
};
