export interface Theme {
  id: string;
  name: string;
  type: 'spiritual' | 'modern';
  colors: {
    background: string;
    surface: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    muted: string;
    border: string;
  };
  glowColor: string;
}

export const THEMES: Theme[] = [
  {
    id: 'dark-masjid',
    name: 'Dark Masjid',
    type: 'spiritual',
    colors: {
      background: '#0a0f1d',
      surface: '#162031',
      primary: '#d4af37',
      secondary: '#1e293b',
      accent: '#2dd4bf',
      text: '#f8fafc',
      muted: '#94a3b8',
      border: '#334155'
    },
    glowColor: 'rgba(212, 175, 55, 0.4)'
  },
  {
    id: 'noor-gold',
    name: 'Noor Gold',
    type: 'spiritual',
    colors: {
      background: '#1a140a',
      surface: '#2d2415',
      primary: '#fbbf24',
      secondary: '#451a03',
      accent: '#d97706',
      text: '#fef3c7',
      muted: '#b45309',
      border: '#78350f'
    },
    glowColor: 'rgba(251, 191, 36, 0.5)'
  },
  {
    id: 'olive-prayer',
    name: 'Olive Prayer',
    type: 'spiritual',
    colors: {
      background: '#171c17',
      surface: '#242b24',
      primary: '#a3b18a',
      secondary: '#3a5a40',
      accent: '#dad7cd',
      text: '#ecf3ec',
      muted: '#588157',
      border: '#344e41'
    },
    glowColor: 'rgba(163, 177, 138, 0.4)'
  },
  {
    id: 'midnight-kaaba',
    name: 'Midnight Kaaba',
    type: 'spiritual',
    colors: {
      background: '#000000',
      surface: '#111111',
      primary: '#d4af37',
      secondary: '#222222',
      accent: '#ffffff',
      text: '#ffffff',
      muted: '#666666',
      border: '#333333'
    },
    glowColor: 'rgba(212, 175, 55, 0.3)'
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    type: 'modern',
    colors: {
      background: '#0f172a',
      surface: 'rgba(30, 41, 59, 0.7)',
      primary: '#38bdf8',
      secondary: 'rgba(51, 65, 85, 0.5)',
      accent: '#f472b6',
      text: '#ffffff',
      muted: '#94a3b8',
      border: 'rgba(255, 255, 255, 0.1)'
    },
    glowColor: 'rgba(56, 189, 248, 0.5)'
  },
  {
    id: 'amoled-black',
    name: 'AMOLED Black',
    type: 'modern',
    colors: {
      background: '#000000',
      surface: '#000000',
      primary: '#ffffff',
      secondary: '#1a1a1a',
      accent: '#3b82f6',
      text: '#ffffff',
      muted: '#444444',
      border: '#222222'
    },
    glowColor: 'rgba(255, 255, 255, 0.2)'
  },
  {
    id: 'nano-banana-pro',
    name: 'Nano Banana Pro',
    type: 'modern',
    colors: {
      background: '#000000',
      surface: '#0f0f0f',
      primary: '#fde047',
      secondary: '#1a1a1a',
      accent: '#84cc16',
      text: '#ffffff',
      muted: '#4b5563',
      border: '#1f2937'
    },
    glowColor: 'rgba(253, 224, 71, 0.4)'
  },
  {
    id: 'royal-amethyst',
    name: 'Royal Amethyst',
    type: 'spiritual',
    colors: {
      background: '#1a0b2e',
      surface: '#2d1b4e',
      primary: '#9d4edo',
      secondary: '#432874',
      accent: '#ffd700',
      text: '#f3e8ff',
      muted: '#766296',
      border: '#584289'
    },
    glowColor: 'rgba(157, 78, 208, 0.5)'
  },
  {
    id: 'desert-mirage',
    name: 'Desert Mirage',
    type: 'spiritual',
    colors: {
      background: '#1c1917',
      surface: '#292524',
      primary: '#fdba74',
      secondary: '#44403c',
      accent: '#2dd4bf',
      text: '#ffedd5',
      muted: '#a8a29e',
      border: '#57534e'
    },
    glowColor: 'rgba(253, 186, 116, 0.4)'
  },
  {
    id: 'deep-ocean',
    name: 'Deep Ocean',
    type: 'modern',
    colors: {
      background: '#020617',
      surface: '#0f172a',
      primary: '#38bdf8',
      secondary: '#1e293b',
      accent: '#0ea5e9',
      text: '#f0f9ff',
      muted: '#64748b',
      border: '#334155'
    },
    glowColor: 'rgba(56, 189, 248, 0.4)'
  },
  {
    id: 'cyber-punk',
    name: 'Cyber Punk',
    type: 'modern',
    colors: {
      background: '#18021f',
      surface: '#2a0436',
      primary: '#f472b6',
      secondary: '#4a085e',
      accent: '#22d3ee',
      text: '#ffeef8',
      muted: '#c026d3',
      border: '#701a75'
    },
    glowColor: 'rgba(244, 114, 182, 0.6)'
  },
  {
    id: 'forest-mist',
    name: 'Forest Mist',
    type: 'spiritual',
    colors: {
      background: '#052e16',
      surface: '#064e3b',
      primary: '#34d399',
      secondary: '#065f46',
      accent: '#a7f3d0',
      text: '#ecfdf5',
      muted: '#10b981',
      border: '#047857'
    },
    glowColor: 'rgba(52, 211, 153, 0.4)'
  },
  {
    id: 'frosted-glass',
    name: 'Frosted Glass',
    type: 'modern',
    colors: {
      background: '#e2e8f0',
      surface: 'rgba(255, 255, 255, 0.65)',
      primary: '#3b82f6',
      secondary: 'rgba(255, 255, 255, 0.4)',
      accent: '#60a5fa',
      text: '#1e293b',
      muted: '#64748b',
      border: 'rgba(255, 255, 255, 0.8)'
    },
    glowColor: 'rgba(59, 130, 246, 0.4)'
  },
  {
    id: 'sunset-blade',
    name: 'Sunset Blade',
    type: 'modern',
    colors: {
      background: '#1a0505',
      surface: '#2a0a0a',
      primary: '#fb923c',
      secondary: '#450a0a',
      accent: '#ef4444',
      text: '#fff7ed',
      muted: '#9a3412',
      border: '#7f1d1d'
    },
    glowColor: 'rgba(251, 146, 60, 0.5)'
  },
  {
    id: 'arctic-aurora',
    name: 'Arctic Aurora',
    type: 'spiritual',
    colors: {
      background: '#041d1d',
      surface: '#062c2c',
      primary: '#2dd4bf',
      secondary: '#0f4c4c',
      accent: '#e0f2fe',
      text: '#ecfeff',
      muted: '#115e59',
      border: '#134e4a'
    },
    glowColor: 'rgba(45, 212, 191, 0.5)'
  },
  {
    id: 'golden-luxury',
    name: 'Golden Luxury',
    type: 'modern',
    colors: {
      background: '#0c0a00',
      surface: '#120f00',
      primary: '#eab308',
      secondary: '#262000',
      accent: '#fef08a',
      text: '#fefce8',
      muted: '#854d0e',
      border: '#422006'
    },
    glowColor: 'rgba(234, 179, 8, 0.5)'
  }
];
