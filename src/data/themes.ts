export type ThemeId = 'midnight' | 'parchment' | 'obsidian' | 'amethyst' | 'sage';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  vibe: string;
  isLight?: boolean;
  swatches: {
    bg: string;
    card: string;
    primary: string;
    secondary: string;
  };
}

export const ASTRO_THEMES: ThemeOption[] = [
  {
    id: 'midnight',
    name: 'Midnight Observatory',
    vibe: 'Deep navy, muted gold & soft lavender (Default)',
    swatches: {
      bg: '#0B1020',
      card: '#171F35',
      primary: '#D9B76E',
      secondary: '#B8A5FF',
    },
  },
  {
    id: 'parchment',
    name: 'Celestial Parchment',
    vibe: 'Warm ivory paper, ink navy & antique brass (Light)',
    isLight: true,
    swatches: {
      bg: '#F6F1E6',
      card: '#FFFDF8',
      primary: '#9A6B1A',
      secondary: '#58459B',
    },
  },
  {
    id: 'obsidian',
    name: 'Obsidian Starlight',
    vibe: 'Matte black night sky, champagne gold & silver',
    swatches: {
      bg: '#07090F',
      card: '#141925',
      primary: '#E5C57B',
      secondary: '#9CB4D8',
    },
  },
  {
    id: 'amethyst',
    name: 'Twilight Amethyst',
    vibe: 'Velvet plum dusk, warm rose gold & soft lilac',
    swatches: {
      bg: '#120B1F',
      card: '#221638',
      primary: '#E4A58B',
      secondary: '#C7B2FF',
    },
  },
  {
    id: 'sage',
    name: 'Astral Forest',
    vibe: 'Deep botanical evergreen, gold & moonlit mint',
    swatches: {
      bg: '#0A1514',
      card: '#152A26',
      primary: '#D9B76E',
      secondary: '#8CC5B1',
    },
  },
];

export const THEME_STORAGE_KEY = 'astrobirthchart_theme';
