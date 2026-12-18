// All site content lives here. Edit this file to update the portfolio;
// no component code needs to change.

export const profile = {
  name: 'Ayman El Hamoussi',
  role: 'Data & AI Engineer',
  location: 'Morocco · Open to remote & relocation',
  available: true,
  headline: 'I turn raw operational data into reliable pipelines, analytics and AI systems that people actually use.',
  intro:
    'Data & AI Engineer with three years at Siemens, building data platforms and machine-learning solutions in an industrial environment. My background spans electrical engineering and computer science, so I am comfortable on both sides of the gap between physical systems and software. I care about data quality, clear provenance and shipping things that hold up in production.',
  email: 'aymanelhamoussi.estc@gmail.com',
  links: {
    github: 'https://github.com/xexino',
    linkedin: 'https://www.linkedin.com/in/ayman-el-hamoussi-415470207/',
  },
};

export const highlights = [
  { value: '3 yrs', label: 'Data & AI engineering at Siemens' },
  { value: 'End-to-end', label: 'From ingestion and modelling to dashboards and APIs' },
  { value: 'EE + CS', label: 'Electrical engineering and computer science foundation' },
];

export const experience = [
  {
    company: 'Siemens',
    role: 'Data & AI Engineer',
    period: '2023 — 2026',
    summary:
      'Designed and operated data and AI solutions for industrial use cases, working with engineering and business teams from requirement to production.',
    points: [
      'Built and maintained data pipelines that ingest, clean and model operational and industrial data for analytics.',
      'Developed machine-learning models and analytics, and took them from notebook prototypes to monitored production services.',
      'Delivered dashboards and APIs that gave engineers and managers trustworthy, self-serve access to data.',
      'Worked in cross-functional, international teams with a focus on data quality, documentation and governance.',
    ],
    stack: ['Python', 'SQL', 'Machine Learning', 'Data Pipelines', 'Industrial Data', 'Cloud'],
  },
  {
    company: 'GOMYCODE',
    role: 'Full-Stack Developer Training (MERN)',
    period: '2020 — 2021',
    summary:
      'Intensive full-stack programme covering MongoDB, Express, React and Node.js, which grounded my software engineering practice.',
    points: [],
    stack: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
  },
];

export const featured = {
  name: 'Raja Scout Intelligence',
  tagline: 'Multi-tenant data platform for football scouting and recruitment',
  description:
    'A B2B SaaS that gives football clubs an isolated workspace for player data, position-specific analytics and an evidence-based recruitment pipeline. Designed with the same rigour as an enterprise data product: provenance on every record, documented methodology and strict tenant isolation.',
  points: [
    { title: 'Analytics engine', text: 'Per-90 normalisation, ratio metrics with minimum-attempt thresholds, percentiles against position pools, cross-season consistency and model-based tactical role fit, each shown with explicit caveats.' },
    { title: 'Data operations', text: 'CSV and JSON ingestion with dry runs and per-row validation errors, an import endpoint for provider and ETL integration, exports, and backup and restore tooling.' },
    { title: 'AI integration', text: 'A secure, read-only Model Context Protocol (MCP) server that lets AI agents query scouting data without write access or cross-tenant leakage.' },
    { title: 'Governance & security', text: 'Every data point tagged DATA / SCOUT / MODEL / NO EVIDENCE, with role-based access for six roles, field-level redaction, JWT auth and a full audit log.' },
  ],
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Pydantic', 'MCP', 'Docker', 'pytest'],
  link: 'https://github.com/xexino/football-scouting',
};

export const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'JavaScript / TypeScript'] },
  { group: 'Data Engineering', items: ['ETL / ELT pipelines', 'Data modelling', 'PostgreSQL', 'SQLAlchemy & Alembic', 'Data quality & governance'] },
  { group: 'Machine Learning & AI', items: ['pandas & NumPy', 'scikit-learn', 'Feature engineering', 'LLM applications', 'AI agents & MCP'] },
  { group: 'Platform & MLOps', items: ['FastAPI', 'Docker', 'CI/CD', 'Cloud deployment', 'Testing with pytest'] },
  { group: 'Domain', items: ['Industrial & IoT data', 'Sports analytics', 'Electrical engineering'] },
];

export const earlierWork = [
  {
    title: 'ShareIt',
    description: 'Social platform with Google authentication, post CRUD, likes, comments, saved posts and image search.',
    image: '/images/shareit.png',
    tags: ['React', 'Sanity', 'Tailwind'],
    link: 'https://github.com/users/xexino/projects/3',
  },
  {
    title: 'E-commerce Dashboard',
    description: 'Admin dashboard with charts, tables, calendar and theme switching.',
    image: '/images/ecom.png',
    tags: ['React', 'Tailwind'],
    link: 'https://github.com/xexino/dashboard',
  },
  {
    title: 'Movie App',
    description: 'Full-stack MERN application for posting and browsing favourite movies.',
    image: '/images/home-movie.png',
    tags: ['MongoDB', 'Express', 'React', 'Node'],
    link: 'https://github.com/xexino/MovieApp',
  },
];

export const education = [
  { title: 'Bachelor in Computer Science', period: '2021' },
  { title: 'Electrical Engineering background', period: '' },
  { title: 'React & Redux certificate, Sololearn', period: '2021' },
];
