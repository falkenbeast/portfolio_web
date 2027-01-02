export interface EducationInfo {
  degree: string;
  field: string;
  status: string;
  institution: string;
}

export interface SiteConfig {
  name: string;
  alias: string;
  monogram: string;
  title: string;
  heroRole: string;
  studio: string;
  studioTagline: string;
  location: string;
  academicStatus: string;
  email: string;
  domain: string;
  canonicalUrl: string;
  heroTagline: string;
  heroSupporting: string;
  contactPrompt: string;
  availability: readonly string[];
  aboutParagraphs: readonly string[];
  exploredAreas: readonly string[];
  beyondTheCode: readonly {
    title: string;
    description: string;
    icon: 'gamepad' | 'music' | 'sliders' | 'sparkles' | 'shield';
  }[];
  education: EducationInfo;
  navItems: readonly {
    id: string;
    label: string;
    href: string;
  }[];
  futureRoutes: {
    traintrackPublicPath: string;
    traintrackFutureUrl: string;
    note: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  name: 'Ayush Srivastava',
  alias: 'Falkenbeast',
  monogram: 'AS',
  title: 'Software Developer Engineer',
  heroRole: 'Software Developer | Building Falkenbeast Labs',
  studio: 'Falkenbeast Labs',
  studioTagline: 'Independent digital products studio',
  location: 'Lucknow, India',
  academicStatus: 'Computer Science Undergraduate – Fourth Year',
  email: '31ayushsrivastava2005@gmail.com',
  domain: 'https://falkenbeast.in',
  canonicalUrl: 'https://falkenbeast.in/',
  heroTagline:
    'Building digital experiences, intelligent applications and creative solutions through code.',
  heroSupporting: 'Based in Lucknow, India. Open to opportunities.',
  contactPrompt:
    "Have an idea, an opportunity or something interesting to build? Let's connect.",
  availability: [
    'Freelance opportunities',
    'Internships',
    'Software development opportunities',
    'Collaborations',
    'Interesting technical projects',
  ],
  aboutParagraphs: [
    'I am a fourth-year Computer Science and Engineering undergraduate who enjoys exploring different areas of technology and developing practical software solutions.',
    'My primary interests include Android development, web development, software engineering and integrating AI capabilities into applications.',
    'I enjoy taking ideas and turning them into working products—whether that involves building an Android application, designing a web platform, developing backend systems or experimenting with hardware and sensors.',
    'I like experimenting across stacks and finding creative, thoughtful ways to solve everyday problems through software.',
  ],
  exploredAreas: [
    'Android application development',
    'Web development',
    'AI integration',
    'IoT and sensor-based projects',
    'Cloud computing & cloud engineering fundamentals',
    'Linux environments',
    'Kali Linux',
    'Cybersecurity & system exploration',
  ],
  beyondTheCode: [
    {
      title: 'Gaming Enthusiast',
      description: 'Appreciating interactive worlds, tight mechanics and the craft behind games.',
      icon: 'gamepad',
    },
    {
      title: 'Music Enthusiast',
      description: 'Soundtracks, rhythm and discovering new sounds that keep ideas flowing.',
      icon: 'music',
    },
    {
      title: 'Music Production Curiosity',
      description: 'Exploring how beats, textures and audio layers come together digitally.',
      icon: 'sliders',
    },
    {
      title: 'Creative Experimentation',
      description: 'Tinkering with unusual ideas, side tools and new tech just to see what works.',
      icon: 'sparkles',
    },
    {
      title: 'Security & Emerging Tech',
      description: 'Curious about cybersecurity fundamentals, Linux systems and where computing goes next.',
      icon: 'shield',
    },
  ],
  education: {
    degree: 'B.Tech – Fourth Year Undergraduate',
    field: 'Computer Science and Engineering',
    status: 'Currently pursuing',
    institution: 'SRM Institute of Science and Technology',
  },
  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  futureRoutes: {
    traintrackPublicPath: '/traintrack',
    traintrackFutureUrl: 'https://falkenbeast.in/traintrack',
    note: 'The portfolio sits strictly at /. Hosting rules must exclude /traintrack so the standalone TrainTrack app can be mounted there later without conflict.',
  },
};
