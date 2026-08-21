import { Metadata } from 'next';
import { site } from './site';

export const siteMetadata: Metadata = {
  title: {
    default: `${site.name} - Software Developer`,
    template: `%s | ${site.name}`,
  },
  description:
    'Software developer building scalable REST APIs, event-driven microservices, and AI-powered products with TypeScript, Go, Node.js, and AWS.',
  keywords: [
    'Subhajit Guchhait',
    'Software Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Distributed Systems',
    'TypeScript',
    'Go',
    'Node.js',
    'AWS',
    'Docker',
    'Kubernetes',
    'Portfolio',
  ],
  authors: [
    {
      name: site.name,
    },
  ],
  creator: site.name,
  metadataBase: new URL(site.url),
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: `${site.name} - Software Developer`,
    description:
      'Portfolio of Subhajit Guchhait, a software developer building scalable backends, sandboxed execution engines, and AI-powered products.',
    url: site.url,
    siteName: `${site.name} Portfolio`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} - Software Developer`,
    description:
      'Portfolio of Subhajit Guchhait, a software developer building scalable backends, sandboxed execution engines, and AI-powered products.',
  },
  robots: {
    index: true,
    follow: true,
  },
};
