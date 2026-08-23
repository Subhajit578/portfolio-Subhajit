export interface ExperienceItem {
  id: string;
  slug: string;
  role: string;
  org: string;
  location: string;
  subtitle: string;
  period: string;
  tech: string[];
  /** Optional lead paragraph, used where the role needs product context. */
  summary?: string;
  points: string[];
}

const experience: ExperienceItem[] = [
  {
    id: '01',
    slug: 'prodsurf',
    role: 'Co-founder and CTO',
    org: 'ProdSurf',
    location: '',
    subtitle: 'AI Feedback Analysis for Product Managers',
    period: 'January 2026 - July 2026',
    tech: [
      'TypeScript',
      'Next.js 15',
      'Turborepo',
      'Anthropic SDK',
      'Inngest',
      'Prisma',
      'Neon',
    ],
    summary:
      'An AI feedback-analysis agent for product managers. PMs upload customer data such as support tickets, NPS responses, reviews, and research docs, and receive ranked, evidence-backed feature briefs where every claim is traceable to a source record.',
    points: [
      'Solo-architected and built the entire product on a TypeScript monorepo using Turborepo, Next.js 15, Neon, Prisma, Inngest, and the Anthropic SDK.',
      'Designed a multi-pass LLM pipeline that classifies thousands of feedback records through batched inference, cutting API calls roughly 30x versus per-record processing, then runs deep per-theme analysis and cross-source synthesis.',
      'Built a hallucination firewall that validates every number and quote in generated output against source records, regenerating any claim that cannot be verified, because a single fabricated statistic destroys PM trust permanently.',
      'Engineered a deterministic, explainable theme-scoring system weighted by severity, churn signal, recency, and source reliability, so rankings are auditable rather than an opaque AI judgment.',
      'Implemented a resilient ingestion layer with multi-format parsing for CSV, XLSX, PDF, and DOCX files, automatic data-type detection, semantic deduplication using embeddings, and a progressive-disclosure pipeline that surfaces first insights in under 8 seconds.',
    ],
  },
  {
    id: '02',
    slug: 'jitsi',
    role: 'Open Source Contributor',
    org: 'Jitsi',
    location: '',
    subtitle: 'Jitsi Video Conference Software',
    // TODO: set real dates if you want them shown.
    period: 'Ongoing',
    tech: ['TypeScript', 'React', 'Redux', 'Node.js'],
    summary:
      'Jitsi is a widely used open source video conferencing platform. My contributions focus on the chat layer of its public API, the surface that applications embedding Jitsi build against.',
    points: [
      "Shipped a merged feature to Jitsi's public API that surfaces message and reply identifiers on chat events, letting apps that embed Jitsi correlate messages and render reply threads.",
      'Fixed a data-loss bug that dropped chat reply metadata before it reached the app state, wiring it through end to end and closing a tracked project issue.',
      'Resolved a broken module import and rebuilt fragmented translation handling into a single component with a missing localization key added, merged upstream.',
    ],
  },
  {
    id: '03',
    slug: 'workiva',
    role: 'Software Developer',
    org: 'Workiva',
    location: 'Ames, IA',
    subtitle: 'Enterprise Workflow Automation and Compliance Platform',
    period: 'May 2025 - Present',
    tech: [
      'Node.js',
      'Express.js',
      'Go',
      'RabbitMQ',
      'MongoDB',
      'PostgreSQL',
      'Docker',
      'AWS EC2',
      'GitHub Actions',
      'Jest',
    ],
    points: [
      'Developed 25-plus REST API endpoints on Node.js and Express.js for user management, workflow execution, and document processing, secured with JWT authentication and role-based access control and documented in OpenAPI/Swagger.',
      'Built event-driven microservices in Go backed by RabbitMQ that process workflow and notification events, decoupling long-running jobs so user-facing requests never block on downstream processing.',
      'Designed data models and tuned queries in MongoDB and PostgreSQL behind millions of workflow records through targeted indexing and query restructuring.',
      'Containerized services with Docker and automated builds and deployments to AWS EC2 through GitHub Actions, with Prometheus and Grafana dashboards to catch production failures early.',
      'Wrote unit and integration tests with Jest and validated 25-plus endpoints with Postman, and improved backend efficiency by reducing redundant queries and unnecessary processing.',
      'Worked closely with Product Owners, Business Analysts, UI/UX designers, QA engineers, and DevOps teams in an Agile (Scrum) environment, contributing to bi-weekly sprint releases and production deployments.',
    ],
  },
  {
    id: '04',
    slug: 'research-assistant',
    role: 'Research Assistant',
    org: 'Iowa State University',
    location: 'Ames, IA',
    subtitle: 'Business and Marketing Department, Data Analyst',
    period: 'January 2025 - May 2026',
    tech: ['Python', 'OpenAI Embeddings', 'Semantic Similarity', 'SQL'],
    points: [
      'Built a Python pipeline that scored roughly 5,000 SEC 10-K filings from every Fortune 500 company across 10 years and 500,000-plus pages against a lexicon of 50-plus AI and ML terms, cutting hundreds of hours of manual reading to one automated run.',
      'Applied OpenAI embeddings and semantic similarity to separate genuine AI strategy in CEO and management-discussion sections from incidental mentions, turning unstructured filings into a year-over-year signal of AI investment.',
      "Triangulated disclosure trends against labor-market demand by querying Wharton's Revelio Labs database with SQL and Python across millions of job postings, building an AI-skills taxonomy that confirmed 10-K narratives matched actual hiring.",
    ],
  },
  {
    id: '05',
    slug: 'web-development-club',
    role: 'Vice President',
    org: 'Web Development Club',
    location: 'Ames, IA',
    subtitle: 'Iowa State University, Leadership and Technical Education',
    period: 'August 2023 - May 2026',
    tech: ['React', 'TypeScript', 'Python', 'Node.js'],
    points: [
      'Led weekly workshops teaching 50-plus students React, TypeScript, Python, Node.js, and full-stack product development from design to launch with real business impact.',
      'Actively participated in code reviews and technical discussions, and mentored students on balancing technical excellence with tangible product outcomes.',
    ],
  },
];

export function getAllExperience(): ExperienceItem[] {
  return experience;
}

export function getExperienceBySlug(slug: string): ExperienceItem | undefined {
  return experience.find((e) => e.slug === slug);
}
