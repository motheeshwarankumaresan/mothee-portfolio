export type CyberThemeId = 'cyber-night' | 'emerald-root' | 'red-team';

export interface CyberThemeOption {
  id: CyberThemeId;
  label: string;
  shortLabel: string;
  canvasColors: {
    bg: string;
    grid: string;
    blockFill: string;
    blockStroke: string;
    primary: string;
    secondary: string;
    danger: string;
    text: string;
    muted: string;
  };
}

export const CYBER_THEMES: CyberThemeOption[] = [
  {
    id: 'cyber-night',
    label: 'CYBER NIGHT',
    shortLabel: 'CYAN',
    canvasColors: {
      bg: '#070912',
      grid: '#162038',
      blockFill: '#0D1220',
      blockStroke: '#22304A',
      primary: '#22D3EE',
      secondary: '#FACC15',
      danger: '#FB7185',
      text: '#F8FAFC',
      muted: '#A8B3CF',
    },
  },
  {
    id: 'emerald-root',
    label: 'EMERALD ROOT',
    shortLabel: 'GREEN',
    canvasColors: {
      bg: '#050505',
      grid: '#102217',
      blockFill: '#0B0F0B',
      blockStroke: '#1B3325',
      primary: '#00FF66',
      secondary: '#34D399',
      danger: '#FB7185',
      text: '#FFFFFF',
      muted: '#A3ADA5',
    },
  },
  {
    id: 'red-team',
    label: 'RED TEAM',
    shortLabel: 'CRIMSON',
    canvasColors: {
      bg: '#09060B',
      grid: '#231320',
      blockFill: '#130D18',
      blockStroke: '#341D2E',
      primary: '#FB7185',
      secondary: '#F59E0B',
      danger: '#EF4444',
      text: '#FFF7F9',
      muted: '#BDA8B7',
    },
  },
];

export function getThemeCanvasColors(themeId: CyberThemeId) {
  return (
    CYBER_THEMES.find((t) => t.id === themeId)?.canvasColors ??
    CYBER_THEMES[0].canvasColors
  );
}
