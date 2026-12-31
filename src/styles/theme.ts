export const BackgroundColors = {
  menu: {
    desktop: 'rgba(233, 232, 232, 0.8)',
    mobile: 'rgba(233, 232, 232, 1)'
  },

  card: '#F5F5F5', // rgb(245, 245, 245)
  navigationBand: 'rgba(233, 232, 232, 0.60)',

  ticketBand: '#ECEBEB', // rgb(236, 235, 235)
  ticketBandDesktop: 'white',
  workshopsBand: '#F9F9F9', // rgb(249, 249, 249)
  goldenPretzelBand: '#FFF8E1',
  footer: '#f9f9f9',

  lastEditionBand: 'rgba(233, 232, 232, 1)',
  vendors: `linear-gradient(180deg, #EAE9E9 1.96%, rgba(244, 243, 243, 0.83) 12.51%, rgba(255, 255, 255, 0.65) 24.29%, #FFF 78.04%, #F3F2F2 91.01%, #EAE9E9 100%);`,
  patterns: `linear-gradient(180deg, #F9F9F9 2%, rgba(252, 251, 251, 0.9) 14%, rgba(255, 255, 255, 0.85) 28%, #FFFFFF 60%, #F5F5F5 86%, #ECEBEB 100%)`,

  green: {
    strong: '#326213',
    medium: '#A4C365',
    light: '#F8FFF4'
  },

  mobileRibbon: '#483E36'
};

export const TextColors = {
  primary: '#151414',
  secondary: '#326213',
  accent: '#C0392B'
};

export const FontFamilies = {
  primary: "'Questrial', sans-serif"
} as const;

export const BorderColors = {
  subtleGreen: 'rgba(50, 98, 19, 0.18)'
};

export const OrganizerColors = {
  accent: '#793b3b'
};

export const WarningColors = {
  background: '#fffbeb',
  badgeBackground: '#fff7ed',
  border: '#f59e0b',
  text: '#92400e',
  badgeText: '#9a3412'
};

export const GrayScale = {
  50: '#FFFFFF',
  100: '#ECEBEB',
  200: '#D8D3D3',
  300: '#C3BCBC',
  400: '#AFA6A6',
  500: '#9A9090',
  600: '#867B7B',
  700: '#726666',
  800: '#5D5252',
  900: '#493F3F'
};

export const Colors = {
  white: 'white',
  grayLight: '#f9f9f9',

  beige1: '#dac9bd',
  red1: '#b77866'
};

export const BrownScale = {
  50: '#FFFDFC',
  100: '#FDF0E4',
  200: '#E6D8CC',
  300: '#D0C1B4',
  400: '#B9AA9D',
  500: '#A29487',
  600: '#8C7E72',
  700: '#75685D',
  800: '#5E5349',
  900: '#483E36'
};

export const Theme = {
  pageContentWidth: '900px'
};

export const HallColors = {
  premium: '#4CBB17', // Kelly Green
  normal1: '#FFAA33', // Yellow Orange
  normal2: '#EC5800', // Persimmon
  normal3: '#ba63b9',
  small1: '#7897b0',
  small2: '#a0bfd6',
  taken: '#d3d3d3',
  taken2: '#dfdfdf',
  empty: BrownScale[50],
  100: '#b9c8ac',
  200: '#97ae85',
  300: '#76945f',
  400: '#547b3a',
  500: '#326213',
  600: '#2b5213',
  700: '#254212'
};

export const getHallColorKey = (colIndex: number): keyof typeof HallColors => {
  return (((colIndex % 4) + 1) * 100) as keyof typeof HallColors;
};
