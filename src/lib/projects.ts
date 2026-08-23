export interface Project {
  id: number;
  slug: string;
  title: string;
  year: string;
  tech: string[];
  description: string;
  myRole: string[];
  /**
   * Screenshot paths. Every image lives in `public/images/`, so a path here
   * looks like '/images/spark-1.webp'. Leave the array empty and the gallery
   * is skipped entirely.
   */
  images: string[];
  /** Thumbnail for the projects list. Empty string renders a title card instead. */
  hoverImage: string;
  github: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    slug: 'spark',
    title: '.spark',
    year: '2026',
    tech: [
      'Next.js',
      'TypeScript',
      'Claude API',
      'AWS Auto Scaling',
      'EC2',
      'Docker',
      'Nginx',
      'PostgreSQL',
      'Prisma',
      'Tailwind CSS',
    ],
    description:
      'An AI-powered platform that builds full-stack applications from a single prompt. Users describe the app they want, and Spark generates the code, spins up a dedicated cloud environment to run it, and serves a live preview in seconds. Each project comes with a browser-based VS Code editor and a follow-up chat to keep iterating, giving anyone the ability to go from idea to running software without writing a line of code.',
    myRole: [
      'Architected an end-to-end AI code-generation pipeline that streams output from Claude and provisions a dedicated, isolated cloud sandbox per user for running and previewing generated apps.',
      "Built a custom streaming parser that reads the LLM's token stream in real time, detecting file and shell-command boundaries across fragmented chunks to write code to disk mid-generation.",
      'Designed a stateful worker orchestrator over an AWS Auto Scaling Group, managing a live fleet of EC2 machines with warm-pool pre-provisioning to eliminate cold-start delays from the user request path.',
      'Implemented a service-level health-check gate that verifies each machine is fully ready before assignment, plus TTL-based cleanup to reclaim idle instances and cap infrastructure cost.',
      'Engineered wildcard-SSL subdomain routing through Nginx and a Node.js proxy layer, mapping each worker to its own live preview and editor URL.',
      'Built a secure REST API with JWT authentication, bcrypt hashing, and Zod validation on PostgreSQL, Prisma, and Neon DB, with a Next.js frontend featuring protected routes, a recursive file explorer, and real-time streaming of generation progress.',
    ],
    images: [
      '/images/spark-1.jpg',
      '/images/spark-2.jpg',
      '/images/spark-3.jpg',
      '/images/spark-4.jpg',
      '/images/spark-5.jpg',
      '/images/spark-6.jpg',
      '/images/spark-7.jpg',
      '/images/spark-8.jpg',
      '/images/spark-9.jpg',
      '/images/spark-10.jpg',
    ],
    hoverImage: '/images/spark-1.jpg',
    github: 'https://github.com/Subhajit578/.spark',
    liveUrl: '',
  },
  {
    id: 2,
    slug: 'second-brain',
    title: 'Second Brain',
    year: '2025',
    tech: [
      'React 19',
      'TypeScript',
      'Node.js',
      'Express',
      'MongoDB Atlas',
      'Vector Search',
      'OpenAI Embeddings',
      'Docker',
      'AWS EC2',
      'Tailwind CSS',
    ],
    description:
      'An AI powered personal knowledge base that lets you capture tweets, YouTube videos, and articles into one searchable library and retrieve them by meaning rather than exact words. Every saved item is enriched with its real content, including video transcripts and full article text, and embedded as a vector, so a search like "memory safe systems language" surfaces your Rust bookmark even when those words never appear in the title. Users can filter by type, tag their content, and publish a read only shared brain to anyone through a single link.',
    myRole: [
      'Built semantic search end to end using OpenAI text embedding 3 small with 1536 dimension vectors and MongoDB Atlas Vector Search, running a vector search aggregation over 100 nearest neighbor candidates and returning the top 10 ranked by cosine similarity, scoped per user through an index level userId filter.',
      'Engineered a content extraction pipeline that pulls YouTube transcripts and parses clean article text with Mozilla Readability and JSDOM, so embeddings capture actual content instead of just titles, with graceful fallbacks that keep saving usable even when an upstream API fails.',
      'Implemented stateless JWT authentication with bcrypt hashing, Zod request validation, and a normalized tag system using atomic upserts to stay duplicate free under concurrent writes.',
      'Designed a public brain sharing feature that generates a random slug for an unauthenticated, fully rendered read only view, revocable instantly with a toggle.',
      'Developed the frontend as a React 19 and React Router single page app with TailwindCSS v4, custom hooks for auth, content, and search, 500ms debounced live search, and native YouTube, tweet, and article previews.',
      'Containerized frontend and backend with multi stage Docker builds and deployed to AWS EC2 behind an nginx reverse proxy that serves the API and app from one origin with no CORS, plus a health check and auto reconnect loop for resilience.',
    ],
    images: [
      '/images/secondbrain-1.jpg',
      '/images/secondbrain-2.jpg',
      '/images/secondbrain-3.jpg',
      '/images/secondbrain-4.jpg',
      '/images/secondbrain-5.jpg',
      '/images/secondbrain-6.jpg',
      '/images/secondbrain-7.jpg',
      '/images/secondbrain-8.jpg',
      '/images/secondbrain-9.jpg',
      '/images/secondbrain-10.jpg',
      '/images/secondbrain-11.jpg',
      '/images/secondbrain-12.jpg',
      '/images/secondbrain-13.jpg',
    ],
    hoverImage: '/images/secondbrain-2.jpg',
    github: 'https://github.com/Subhajit578/SecondBrain',
    liveUrl: '',
  },
  {
    id: 3,
    slug: 'crucible',
    title: 'Crucible',
    year: '2025',
    tech: [
      'TypeScript',
      'Next.js',
      'Node.js',
      'Express',
      'Docker',
      'Turborepo',
      'PostgreSQL',
      'Prisma',
      'Tailwind CSS',
    ],
    description:
      'A competitive-programming judge with a code execution engine built entirely from scratch, with no Judge0 or third-party runner. Users solve algorithmic problems in Python, JavaScript, or Java and submit solutions that are compiled and executed against hidden test cases inside isolated Docker containers. Each submission returns a graded verdict such as Accepted, Wrong Answer, Time Limit Exceeded, Memory Limit Exceeded, Runtime Error, or Compile Error, along with per-test output and execution timing. Every submission runs in a locked-down, disposable sandbox engineered to safely execute untrusted code at scale.',
    myRole: [
      'Designed and built a from-scratch code execution engine that compiles and runs untrusted submissions inside ephemeral Docker containers, isolated with network blocking, memory caps, CPU quotas, PID limits, and a read-only filesystem.',
      'Hardened the sandbox against real attacks such as fork bombs, infinite loops, and output floods using a host-side kill-switch timer and a streaming output cap, with every runner executing as a non-root user for defence in depth.',
      'Architected a declarative language registry driving a generic compile and run pipeline, making support for a new language a single config entry rather than an engine change.',
      'Built a code generation layer that synthesizes stdin and stdout harnesses from structured problem definitions, so users submit only a function body instead of a full program.',
      'Engineered a fail-fast grading pipeline with JSON deep-equality comparison that is immune to whitespace and ordering differences, plus a priority-ordered verdict resolver matching production judge behaviour.',
      'Structured the system as a Turborepo monorepo cleanly separating the REST API, the async grading worker, and a reusable sandbox package, with a submit-and-poll REST API and a Next.js frontend for browsing problems, editing code, and viewing live verdicts.',
    ],
    images: [
      '/images/crucible-2.png',
      '/images/crucible-3.png',
      '/images/crucible-1.png',
    ],
    hoverImage: '/images/crucible-1.png',
    github: 'https://github.com/Subhajit578/leetcode-clone',
    liveUrl: '',
  },
  {
    id: 4,
    slug: 'excalidraw',
    title: 'Collaborative Whiteboard',
    year: '2025',
    tech: [
      'TypeScript',
      'Next.js',
      'WebSockets',
      'Turborepo',
      'PostgreSQL',
      'Prisma',
      'Zod',
      'HTML5 Canvas',
    ],
    description:
      'A real-time collaborative whiteboard application inspired by Excalidraw, where users create shareable canvas rooms and sketch together with shapes and freehand strokes that sync instantly across every connected client. Each canvas persists to a database so work is never lost, and a dashboard lets users manage, rename, and share their canvases with collaborators.',
    myRole: [
      'Architected the project as a Turborepo/pnpm monorepo, splitting the system into a Next.js frontend and two independent backend services (HTTP + WebSocket) that share common types, a database client, and config through internal workspace packages.',
      'Built a raw WebSocket server with ws to broadcast shape creation and in-progress pencil strokes in real time, tracking room membership per socket so updates only reach collaborators viewing the same canvas.',
      'Implemented a canvas rendering engine from scratch on the HTML5 Canvas API, supporting rectangle, circle, and freehand pencil tools with live stroke previews while drawing and full shape history playback on load.',
      'Designed JWT-based authentication with bcrypt password hashing and Express middleware to protect room and shape endpoints from unauthorized access.',
      'Modeled the data layer with PostgreSQL and Prisma, defining relations between users, rooms, and shapes, and shared the generated client across both backend services via an internal db-package.',
      'Enforced end-to-end input validation using Zod schemas shared between the frontend and backend, and built a canvas management dashboard supporting create, rename, delete, and slug-based shareable links.',
    ],
    // Intentionally image-free.
    images: [],
    hoverImage: '',
    github: 'https://github.com/Subhajit578/ExcaliDrawE2E',
    liveUrl: '',
  },
];
export function getAllProjects(): Project[] {
  return projects;
}
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
