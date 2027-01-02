export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'mobile'
  | 'databases'
  | 'tools'
  | 'fundamentals'
  | 'interests';

export interface SkillItem {
  name: string;
  detail?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  summary: string;
  accent: 'crimson' | 'signal' | 'silver' | 'white';
  items: readonly SkillItem[];
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    shortLabel: 'Languages',
    summary: 'Core languages used across application logic, backend services and problem solving.',
    accent: 'crimson',
    items: [
      { name: 'Java', detail: 'Object-oriented systems & coursework' },
      { name: 'Kotlin', detail: 'Android & Jetpack Compose apps' },
      { name: 'C++', detail: 'Algorithms & foundational systems' },
      { name: 'Python', detail: 'APIs, data pipelines & AI tooling' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    shortLabel: 'Frontend',
    summary: 'Building responsive, accessible interfaces with modern component architectures.',
    accent: 'silver',
    items: [
      { name: 'React.js', detail: 'Interactive web UIs & SPAs' },
      { name: 'HTML', detail: 'Semantic document structure' },
      { name: 'CSS', detail: 'Responsive layout & styling systems' },
      { name: 'JavaScript', detail: 'Browser interactivity & async flows' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    shortLabel: 'Backend',
    summary: 'Designing clean APIs and service layers that connect data, logic and client apps.',
    accent: 'signal',
    items: [
      { name: 'FastAPI', detail: 'High-clarity Python REST services' },
      { name: 'Node.js', detail: 'JavaScript server runtime & tooling' },
      { name: 'REST APIs', detail: 'Structured endpoint & contract design' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Development',
    shortLabel: 'Mobile',
    summary: 'Native Android engineering and cross-platform exploration for everyday devices.',
    accent: 'crimson',
    items: [
      { name: 'Android Development', detail: 'Native app architecture & lifecycle' },
      { name: 'Kotlin', detail: 'Modern Android development' },
      { name: 'Flutter', detail: 'Cross-platform UI exploration' },
      { name: 'Dart', detail: 'Flutter application language' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    shortLabel: 'Databases',
    summary: 'Relational modeling and cloud-backed storage suited to web and mobile apps.',
    accent: 'silver',
    items: [
      { name: 'PostgreSQL', detail: 'Relational & geospatial data' },
      { name: 'MySQL', detail: 'Structured SQL databases' },
      { name: 'Firebase', detail: 'Auth & Cloud Firestore sync' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Environments',
    shortLabel: 'Tools & OS',
    summary: 'Daily development workflows, version control and Linux-based environments.',
    accent: 'white',
    items: [
      { name: 'Android Studio', detail: 'Native Android IDE & emulator' },
      { name: 'VS Code', detail: 'Web, Python & general editing' },
      { name: 'Git', detail: 'Source version control' },
      { name: 'GitHub', detail: 'Code collaboration & workflows' },
      { name: 'Kali Linux', detail: 'Security & system exploration' },
      { name: 'Linux', detail: 'CLI, shell & server environments' },
    ],
  },
  {
    id: 'fundamentals',
    label: 'Computer Science Fundamentals',
    shortLabel: 'CS Core',
    summary: 'Foundational concepts that guide reliable software design and reasoning.',
    accent: 'crimson',
    items: [
      { name: 'Data Structures and Algorithms', detail: 'Core problem-solving foundations' },
      { name: 'Object-Oriented Programming', detail: 'Modular software modeling' },
      { name: 'Database Management Systems', detail: 'Schemas, indexing & transactions' },
      { name: 'Operating Systems', detail: 'Processes, memory & concurrency basics' },
    ],
  },
  {
    id: 'interests',
    label: 'Additional Interests',
    shortLabel: 'Exploring',
    summary: 'Domains I actively experiment with beyond standard application development.',
    accent: 'signal',
    items: [
      { name: 'Artificial Intelligence Integration', detail: 'Embedding ML/LLM capabilities' },
      { name: 'IoT and Sensor-Based Development', detail: 'Hardware & sensor prototyping' },
      { name: 'Cloud Computing', detail: 'Cloud engineering fundamentals' },
      { name: 'Cybersecurity', detail: 'System security exploration' },
    ],
  },
];
