import { useWindowDimensions } from 'react-native';
/**
 * HeatShield design tokens.
 * Identity: sun arc instrument panel. Pale sand ground #FFF6E9, burnt
 * orange #D9480F primary, deep slate #164E63 secondary, amber accent.
 * Display face Space Grotesk 700 via @expo-google-fonts/space-grotesk,
 * a family not used by the previous app (LendLoop used Outfit).
 * Deliberately unlike LendLoop (cream, coral and teal, top segmented
 * tabs, card stack hero, 24px cards, loop ring refresh): HeatShield
 * uses a flat slate bottom dock, a sun arc data hero with an hourly
 * heat timeline, sharper 18px cards, and a sun climbing refresh motif.
 */
export const palette = {
  ground: '#FFF6E9', groundDeep: '#FDEBD2',
  paper: '#FFFFFF', surface: '#FFFFFF', surfaceSoft: '#FDEBD2',
  coral: '#D9480F', coralDeep: '#7C2D12', coralSoft: '#FDEBD2',
  teal: '#164E63', tealDeep: '#0B2E3D', tealSoft: '#D7EDF5',
  cream: '#FFF6E9', creamSoft: '#FDEBD2',
  ink: '#1C1917', inkSoft: '#57534E', inkLight: '#A8A29E',
  ok: '#15803D', okSoft: '#DCFCE7', warn: '#B45309', warnSoft: '#FEF3C7',
  error: '#B91C1C', errorSoft: '#FDE3E3', success: '#15803D', successSoft: '#DCFCE7',
  body: '#44403C', muted: '#F3E2C7', line: 'rgba(217, 72, 15, 0.20)',
  glass: 'rgba(255, 255, 255, 0.78)', glassStrong: 'rgba(255, 255, 255, 0.95)',
  sheet: 'rgba(255, 255, 255, 0.98)', aurora: ['#FFF6E9', '#FDEBD2', '#D7EDF5'] as const,
  forest: '#D9480F', forestDeep: '#0B2E3D', forestSoft: '#D7EDF5',
  marigold: '#F59E0B', marigoldDeep: '#92400E', marigoldSoft: '#FEF3C7',
  aqua: '#164E63', aquaDeep: '#0B2E3D', aquaSoft: '#D7EDF5',
  mist: '#FDEBD2', mistCard: '#FFFFFF', plum: '#D9480F', plumDeep: '#7C2D12', plumSoft: '#FDEBD2',
  peach: '#D9480F', peachDeep: '#7C2D12', peachSoft: '#FDEBD2',
} as const;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radii = { sm: 12, md: 18, card: 18, sheet: 36, pill: 999, input: 14 } as const;
export const font = { display: 'SpaceGrotesk_700Bold', displayHeavy: 'SpaceGrotesk_700Bold', bold: 'SpaceGrotesk_700Bold' } as const;
export const type = {
  display: { fontFamily: font.displayHeavy, fontSize: 36, lineHeight: 42, letterSpacing: 0.2 },
  displayWide: { fontFamily: font.displayHeavy, fontSize: 50, lineHeight: 56, letterSpacing: 0.2 },
  title: { fontFamily: font.display, fontSize: 24, lineHeight: 30, letterSpacing: 0.2 },
  subtitle: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '700' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const, letterSpacing: 0.6 },
  label: { fontSize: 11, lineHeight: 14, fontWeight: '700' as const, letterSpacing: 1.1 },
} as const;
export const shadows = {
  card: { shadowColor: '#0B2E3D', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.13, shadowRadius: 22, elevation: 6 },
  glow: { shadowColor: '#D9480F', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.32, shadowRadius: 18, elevation: 8 },
  float: { shadowColor: '#0B2E3D', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.11, shadowRadius: 12, elevation: 3 },
} as const;
export type Breakpoint = 'compact' | 'medium' | 'wide' | 'desktop';
export interface Responsive { breakpoint: Breakpoint; width: number; contentMaxWidth: number; pad: number; columns: number; twoPane: boolean; display: typeof type.display | typeof type.displayWide; }
export function useResponsive(): Responsive {
  const { width } = useWindowDimensions();
  if (width < 600) return { breakpoint: 'compact', width, contentMaxWidth: width, pad: 18, columns: 1, twoPane: false, display: type.display };
  if (width < 840) return { breakpoint: 'medium', width, contentMaxWidth: 620, pad: 24, columns: 2, twoPane: false, display: type.displayWide };
  if (width < 1280) return { breakpoint: 'wide', width, contentMaxWidth: 980, pad: 30, columns: 2, twoPane: true, display: type.displayWide };
  return { breakpoint: 'desktop', width, contentMaxWidth: 1080, pad: 36, columns: 3, twoPane: true, display: type.displayWide };
}
