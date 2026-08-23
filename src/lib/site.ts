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
  url: 'https://subhajit.dev',
  resume: '/subhajit_guchhait_resume.pdf',
  // The photo you drop into public/images/ (see public/images/README.md).
  profileImage: '/images/profile.jpg',
  socials: {
    github: 'https://github.com/Subhajit578',
    linkedin: 'https://www.linkedin.com/in/subhajitguchhait/',
  },
} as const;
