/**
 * Every text/background pair used in the app is checked for contrast in
 * __tests__/contrast.test.ts. Add new pairs there when adding colours.
 */
export const Colors = {
  page: '#F1F6FB',
  surface: '#FFFFFF',
  ink: '#14263D',
  muted: '#3F5268',
  line: '#C4D3E2',
  control: '#5F7890', // borders of interactive elements, 3:1 or better
  primary: '#0A4A8F',
  primarySoft: '#DCEAF8',
  success: '#14603A',
  successSoft: '#DFF3E6',
  danger: '#9C2617',
  dangerSoft: '#FCE8E3',
  gold: '#FFC83D',
  goldSoft: '#FFF2CC',
  night: '#0B2342',
  nightSoft: '#17375F',
  fox: '#C2540F',
  foxSoft: '#FFEBDC',
  link: '#0A48B5',
  chatHeader: '#0B5A4E',
  chatPage: '#EFE8DD',
  chatMine: '#D8F5CF',
  smsBubble: '#E6EBF1',
  onNight: '#DCE8F6',
};

export const Fonts = { regular: 'Heebo_400Regular', bold: 'Heebo_700Bold' };

/** Sizes at normal text scale. Nothing in the app is smaller than 17. */
export const FontSizes = { small: 17, body: 20, lead: 23, title: 28, display: 36 };

export const Space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const Radius = { sm: 10, md: 14, lg: 20 };

/** Larger than the 44–48px minimum: easier for shaky or less precise hands. */
export const TOUCH = 56;

export const MAX_WIDTH = 680;
