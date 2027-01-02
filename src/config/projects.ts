export type ProjectCategory = 'web' | 'mobile' | 'ai-data' | 'systems';

export interface ProjectLinkConfig {
  label: string;
  url: string | null;
  pendingNote?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle?: string;
  tagline?: string;
  organization?: string;
  organizationLabel?: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: string;
  featured: boolean;
  isMain?: boolean;
  accent: 'cyan' | 'magenta' | 'blue' | 'violet';
  description: string;
  disclaimer?: string;
  highlights: readonly string[];
  techStack: readonly string[];
  primaryLink?: ProjectLinkConfig;
  repoUrl?: string | null;
}

export interface SmallExperiment {
  id: string;
  name: string;
  categoryLabel: string;
  summary: string;
  techStack: readonly string[];
  status: string;
  url?: string | null;
}

/**
 * CENTRALIZED PROJECT DESTINATIONS
 *
 * Update a project's URL here once it is publicly deployed.
 * Do NOT hardcode project deployment URLs inside components.
 */
export const PROJECT_DESTINATIONS = {
  traintrack: 'https://falkenbeast.in/traintrack/' as string | null,
  trakacc: null as string | null,
  cervicalCancerDetection: null as string | null,
  autoq: null as string | null,
  aiCodeReview: null as string | null,
};

/**
 * Optional public source repository URLs.
 * Leave as `null` until verified public repos are provided.
 */
export const PROJECT_REPOS = {
  traintrack: 'https://github.com/falkenbeast/TrainTrack' as string | null,
  trakacc: null as string | null,
  cervicalCancerDetection: null as string | null,
  autoq: null as string | null,
  aiCodeReview: null as string | null,
};

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: 'traintrack',
    name: 'TrainTrack',
    tagline: 'Your Interface to Indian Railways.',
    organization: 'Falkenbeast Labs',
    organizationLabel: 'A digital product by Falkenbeast Labs',
    category: 'web',
    categoryLabel: 'Web Platform · Geospatial',
    status: 'Featured / Main Project',
    featured: true,
    isMain: true,
    accent: 'cyan',
    description:
      'TrainTrack is an Indian Railways information and tracking platform designed to provide users with railway network exploration, train information, station intelligence and travel-related tools. The platform combines railway network visualization, train search, station exploration and journey information in a unified interface.',
    highlights: [
      'Interactive railway network map',
      'Train search and tracking',
      'Station Explorer',
      'Journey and travel tools',
      'Railway network intelligence',
      'Responsive interface',
    ],
    techStack: [
      'React',
      'Vite',
      'FastAPI',
      'PostgreSQL',
      'PostGIS',
      'MapLibre GL JS',
      'Python',
    ],
    primaryLink: {
      label: 'Explore TrainTrack',
      url: PROJECT_DESTINATIONS.traintrack,
    },
    repoUrl: PROJECT_REPOS.traintrack,
  },
  {
    id: 'trakacc',
    name: 'TraKacc',
    subtitle: 'Expense & Subscription Manager',
    organization: 'Falkenbeast Labs',
    organizationLabel: 'Built under Falkenbeast Labs',
    category: 'mobile',
    categoryLabel: 'Android Application',
    status: 'Featured Project · In Active Development',
    featured: true,
    accent: 'magenta',
    description:
      'A smart expense and subscription management Android application designed to simplify personal financial tracking with clean Jetpack Compose UI, automated recurring tracking and cloud sync.',
    highlights: [
      'Expense management',
      'Subscription tracking',
      'Budget management',
      'Financial analytics',
      'Recurring expense automation',
      'Smart insights',
      'Reminder notifications',
    ],
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'MVVM',
      'Room',
      'Firebase Authentication',
      'Cloud Firestore',
      'WorkManager',
    ],
    primaryLink: {
      label: 'View Project',
      url: PROJECT_DESTINATIONS.trakacc,
    },
    repoUrl: PROJECT_REPOS.trakacc,
  },
  {
    id: 'cervical-cancer-detection',
    name: 'Cervical Cancer Detection',
    subtitle: 'Computer Vision & Deep Learning Study',
    category: 'ai-data',
    categoryLabel: 'AI / Deep Learning · Research',
    status: 'Academic Research Project',
    featured: true,
    accent: 'blue',
    description:
      'A computer vision and deep learning project exploring automated classification of cervical images into Normal, Pre-cancer and Cancer categories using MobileNetV2 transfer learning.',
    disclaimer:
      'Academic research and development project only. Not clinically validated and not intended for medical diagnosis.',
    highlights: [
      'Multi-class classification: Normal, Pre-cancer and Cancer',
      'Transfer learning pipeline built with MobileNetV2',
      'Structured image preprocessing and augmentation workflow',
      'Model evaluation focused on exploratory academic analysis',
    ],
    techStack: [
      'Python',
      'TensorFlow',
      'MobileNetV2',
      'Image Processing',
      'Deep Learning',
    ],
    primaryLink: {
      label: 'View Project',
      url: PROJECT_DESTINATIONS.cervicalCancerDetection,
    },
    repoUrl: PROJECT_REPOS.cervicalCancerDetection,
  },
  {
    id: 'autoq',
    name: 'AutoQ',
    subtitle: 'Automotive Quality Intelligence System',
    category: 'ai-data',
    categoryLabel: 'Data Intelligence · Full Stack',
    status: 'Featured Project',
    featured: true,
    accent: 'cyan',
    description:
      'A software-based automotive quality intelligence platform designed to analyze structured data and provide predictive insights through interactive visual analytics.',
    highlights: [
      'Structured automotive data analysis pipelines',
      'Predictive quality modeling with Scikit-learn',
      'Interactive analytics dashboards powered by Recharts',
      'REST backend built with FastAPI and SQLite storage',
    ],
    techStack: [
      'React',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'SQLite',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Recharts',
    ],
    primaryLink: {
      label: 'View Project',
      url: PROJECT_DESTINATIONS.autoq,
    },
    repoUrl: PROJECT_REPOS.autoq,
  },
  {
    id: 'ai-code-review-assistant',
    name: 'AI Code Review Assistant',
    subtitle: 'LLM-Assisted Static Feedback Tool',
    category: 'ai-data',
    categoryLabel: 'AI Integration · Developer Tool',
    status: 'Featured Project',
    featured: true,
    accent: 'magenta',
    description:
      'An AI-assisted code review application designed to analyze submitted code and help identify potential issues and improvement opportunities.',
    highlights: [
      'Interactive code submission interface built with React and Vite',
      'FastAPI backend coordinating AI/LLM code analysis requests',
      'Structured feedback highlighting potential issues and improvements',
      'Clean separation between review interface and model integration layer',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'Vite', 'AI/LLM Integration'],
    primaryLink: {
      label: 'View Project',
      url: PROJECT_DESTINATIONS.aiCodeReview,
    },
    repoUrl: PROJECT_REPOS.aiCodeReview,
  },
];

export interface StudioEcosystemItem {
  id: string;
  name: string;
  tier: 'flagship' | 'planned-major' | 'product';
  status: string;
  category: string;
  summary: string;
  url?: string | null;
  repoUrl?: string | null;
}

export const STUDIO_ECOSYSTEM: readonly StudioEcosystemItem[] = [
  {
    id: 'traintrack',
    name: 'TrainTrack',
    tier: 'flagship',
    status: 'Completed Flagship Product · Live',
    category: 'Web Platform · Geospatial',
    summary:
      'Indian Railways tracking and journey-information platform featuring network exploration, train search, station intelligence and travel tools.',
    url: PROJECT_DESTINATIONS.traintrack,
    repoUrl: PROJECT_REPOS.traintrack,
  },
  {
    id: 'scamshield-india',
    name: 'ScamShield India',
    tier: 'planned-major',
    status: 'Planned Major Project',
    category: 'Digital Safety · Product Concept',
    summary:
      'A planned initiative focused on practical digital safety and scam-awareness tooling tailored for everyday users in India. Currently in concept planning.',
    url: null,
    repoUrl: null,
  },
  {
    id: 'trakacc',
    name: 'TraKacc',
    tier: 'product',
    status: 'In Active Development',
    category: 'Android Application',
    summary:
      'Expense and subscription management app built with Kotlin, Jetpack Compose, Room and Firebase sync.',
    url: PROJECT_DESTINATIONS.trakacc,
    repoUrl: PROJECT_REPOS.trakacc,
  },
  {
    id: 'autoq',
    name: 'AutoQ',
    tier: 'product',
    status: 'Featured Project',
    category: 'Data Intelligence · Full Stack',
    summary:
      'Software-based automotive quality intelligence platform combining FastAPI, SQLite, Scikit-learn and interactive visual analytics.',
    url: PROJECT_DESTINATIONS.autoq,
    repoUrl: PROJECT_REPOS.autoq,
  },
];

export const MORE_EXPERIMENTS: readonly SmallExperiment[] = [
  {
    id: 'moodcam',
    name: 'MoodCam',
    categoryLabel: 'Computer Vision Experiment',
    summary:
      'An exploratory camera-based software experiment investigating visual expression cues and lightweight real-time interaction.',
    techStack: ['Python', 'Computer Vision'],
    status: 'Experiment',
    url: null,
  },
  {
    id: 'airline-management-system',
    name: 'Airline Management System',
    categoryLabel: 'Software Systems Project',
    summary:
      'Structured management software modeling flight schedules, passenger records and reservation workflows.',
    techStack: ['Java / SQL', 'OOP', 'DBMS'],
    status: 'Academic Project',
    url: null,
  },
  {
    id: 'student-management-portal',
    name: 'Student Management Portal',
    categoryLabel: 'Web / CRUD Application',
    summary:
      'A portal concept for organizing student records, academic entries and administrative views in a clean web interface.',
    techStack: ['Web Development', 'Database'],
    status: 'Academic Project',
    url: null,
  },
  {
    id: 'iot-sensor-prototypes',
    name: 'IoT & Sensor Experiments',
    categoryLabel: 'Hardware & Embedded Exploration',
    summary:
      'Smaller hardware-meets-software experiments connecting sensors, microcontrollers and simple software feedback loops.',
    techStack: ['IoT', 'Sensors', 'Python'],
    status: 'Ongoing Curiosity',
    url: null,
  },
];
