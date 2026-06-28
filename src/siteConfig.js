export const siteConfig = {
  candidateName: 'Charishma',
  productName: 'AssignTrack Studio',
  brandMark: 'CT',
  tagline: 'Student assignment submission system',
  heroLabel: 'MERN stack college portal',
  heroTitle: 'Manage student assignments, submissions, and reviews from one place.',
  heroCopy:
    'This project combines a React frontend with an Express and MongoDB backend so staff can maintain student records, publish assignments, and track submission progress.',
  theme: {
    primary: '#0f766e',
    primaryDark: '#115e59',
    accent: '#f97316',
    ink: '#172033',
    muted: '#5f6f83',
    line: '#d7e0ea',
    surface: '#ffffff',
    soft: '#ecfeff',
    background:
      'radial-gradient(circle at top left, rgba(15, 118, 110, 0.16), transparent 28rem), linear-gradient(180deg, #f4fffe 0%, #eef5f7 100%)',
  },
};

export const themeStyle = {
  '--primary': siteConfig.theme.primary,
  '--primary-dark': siteConfig.theme.primaryDark,
  '--accent': siteConfig.theme.accent,
  '--ink': siteConfig.theme.ink,
  '--muted': siteConfig.theme.muted,
  '--line': siteConfig.theme.line,
  '--surface': siteConfig.theme.surface,
  '--soft': siteConfig.theme.soft,
  '--page-background': siteConfig.theme.background,
};
