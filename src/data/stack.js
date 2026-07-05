// Node graph data for the Stack Console section.
// Positions are laid out on a 800x560 viewBox, clustered loosely by category
// so the graph reads as an architecture diagram rather than a random scatter.

export const CATEGORIES = {
  frontend: { label: 'Frontend', color: '#E67E22' },
  backend: { label: 'Backend', color: '#D4A017' },
  ai: { label: 'AI & ML', color: '#8BA888' },
  database: { label: 'Database', color: '#C97B63' },
  tools: { label: 'Tools', color: '#B9A67F' },
  lang: { label: 'Languages', color: '#9AA5B1' },
};

export const NODES = [
  { id: 'react', label: 'React', category: 'frontend', x: 220, y: 140 },
  { id: 'tailwind', label: 'TailwindCSS', category: 'frontend', x: 130, y: 220 },

  { id: 'node', label: 'Node.js', category: 'backend', x: 420, y: 110 },
  { id: 'express', label: 'Express', category: 'backend', x: 520, y: 170 },
  { id: 'spring', label: 'Spring Boot', category: 'backend', x: 470, y: 260 },

  { id: 'python', label: 'Python', category: 'ai', x: 300, y: 330 },
  { id: 'ml', label: 'Machine Learning', category: 'ai', x: 200, y: 400 },
  { id: 'nlp', label: 'NLP', category: 'ai', x: 330, y: 450 },
  { id: 'tensorflow', label: 'TensorFlow', category: 'ai', x: 420, y: 400 },

  { id: 'mysql', label: 'MySQL', category: 'database', x: 560, y: 320 },
  { id: 'postgresql', label: 'PostgreSQL', category: 'database', x: 640, y: 260 },
  { id: 'mongodb', label: 'MongoDB', category: 'database', x: 610, y: 400 },

  { id: 'git', label: 'Git', category: 'tools', x: 90, y: 340 },
  { id: 'github', label: 'GitHub', category: 'tools', x: 60, y: 420 },

  { id: 'java', label: 'Java', category: 'lang', x: 380, y: 190 },
  { id: 'js', label: 'JavaScript', category: 'lang', x: 260, y: 220 },
];

export const CONNECTIONS = [
  ['react', 'tailwind'],
  ['react', 'js'],
  ['react', 'node'],
  ['node', 'express'],
  ['express', 'mongodb'],
  ['express', 'mysql'],
  ['java', 'spring'],
  ['spring', 'mysql'],
  ['spring', 'postgresql'],
  ['python', 'ml'],
  ['python', 'nlp'],
  ['ml', 'tensorflow'],
  ['ml', 'nlp'],
  ['nlp', 'mysql'],
  ['python', 'mysql'],
  ['git', 'github'],
  ['git', 'react'],
  ['git', 'python'],
  ['js', 'node'],
  ['react', 'github'],
];

// tech id -> projects it was used in, with a one-line "where"
export const USAGE = {
  react: {
    projects: ['CareerForge', 'Portfolio Website'],
    note: 'Component-based UIs and dashboard views.',
  },
  tailwind: {
    projects: ['CareerForge', 'Portfolio Website'],
    note: 'Design system and responsive layout.',
  },
  node: { projects: ['CareerForge'], note: 'REST API server runtime.' },
  express: { projects: ['CareerForge'], note: 'Routing and middleware layer.' },
  spring: { projects: ['Backend coursework'], note: 'Java service-layer practice.' },
  python: {
    projects: ['AI Ticket Automation', 'Financial News Summarizer'],
    note: 'Core language for ML pipelines.',
  },
  ml: {
    projects: ['AI Ticket Automation', 'Healthcare Chatbot'],
    note: 'Classification and priority-detection models.',
  },
  nlp: {
    projects: ['AI Ticket Automation', 'Healthcare Chatbot'],
    note: 'Text preprocessing and intent recognition.',
  },
  tensorflow: { projects: ['ML coursework'], note: 'Model experimentation.' },
  mysql: {
    projects: ['AI Ticket Automation', 'CareerForge'],
    note: 'Relational storage for tickets and user data.',
  },
  postgresql: { projects: ['Coursework projects'], note: 'Relational data practice.' },
  mongodb: { projects: ['CareerForge'], note: 'Document storage for app data.' },
  git: { projects: ['All projects'], note: 'Version control across every build.' },
  github: { projects: ['All projects'], note: 'Source hosting and collaboration.' },
  java: { projects: ['Blog Management System'], note: 'JDBC-backed CRUD application.' },
  js: { projects: ['PeerTutor', 'CareerForge'], note: 'Client-side interactivity.' },
};
