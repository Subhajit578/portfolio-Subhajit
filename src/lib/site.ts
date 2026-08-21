/**
 * Single source of truth for every personal detail on the site.
 * Change a value here and it updates everywhere it is used.
 */

export const site = {
  name: 'Subhajit Guchhait',
  firstName: 'Subhajit',
  lastName: 'Guchhait',
  role: 'Software Developer',
  location: 'Ames, IA',
  timeZone: 'America/Chicago',
  timeZoneLabel: 'CT',
  email: 'subhajitguchhait04@gmail.com',
  phone: '+1 (515) 766-1635',
  url: 'https://subhajit.dev',
  resume: '/subhajit_guchhait_resume.pdf',
  // The photo you drop into public/images/ (see public/images/README.md).
  profileImage: '/images/profile.jpg',
  socials: {
    github: 'https://github.com/Subhajit578',
    // TODO: replace with your real LinkedIn URL before deploying.
    linkedin: 'https://www.linkedin.com/in/subhajit-guchhait',
    sourceCode: 'https://github.com/Subhajit578/portfolio',
  },
} as const;
