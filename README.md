# Portfolio

The personal portfolio of [**Subhajit Guchhait**](https://github.com/Subhajit578). Built with Next.js 15,
GSAP, and Lenis, it features scroll-driven animations, animated page transitions, smooth scrolling,
and a working contact form.

## Features

- Scroll-driven GSAP animations using ScrollTrigger
- Smooth scrolling powered by Lenis
- Animated page transitions using next-transition-router
- Custom cursor with interactive hover states
- Film grain overlay, marquee strips, and dynamic interactive background
- Contact form backed by Nodemailer with validation and spam checks
- Generated Open Graph card via `next/og` — no static image to maintain
- Fully typed with TypeScript

## Getting Started

**Prerequisites:** Node.js 18+ and npm.

```bash
npm install
```

Create a `.env.local` file in the root:

```env
GMAIL_APP_PASSWORD=your_gmail_app_password
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

The contact form sends through Gmail SMTP, so `GMAIL_APP_PASSWORD` must be an
[app password](https://support.google.com/accounts/answer/185833) for the address in
`src/lib/site.ts`. In development, if SMTP fails the message is appended to `messages.txt`
instead of being lost.

Start the development server:

```bash
npm run dev
```

## Making it yours

| What | Where |
|---|---|
| Name, email, socials, résumé path, timezone | `src/lib/site.ts` |
| Projects (copy, tech tags, screenshots, links) | `src/lib/projects.ts` |
| About Me copy and photo slot | `src/components/sections/AboutMe.tsx` |
| Services / "What I Do" | `src/components/sections/Services.tsx` |
| Tech stack rows and icons | `src/components/sections/TechStack.tsx` |
| SEO title, description, keywords | `src/lib/metadata.ts` |
| Images (all of them) | `public/images/` — see its README |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run format` | Format code with Prettier |

## Project Structure

```
src/
├── app/                  # App Router pages, layouts, and API routes
│   ├── api/              # Backend handlers (contact form)
│   ├── projects/         # Individual project pages
│   ├── icon.svg          # Favicon (file convention)
│   └── opengraph-image.tsx
├── components/
│   ├── canvas/           # Canvas background components
│   ├── project/          # Project detail components
│   ├── providers/        # Lenis smooth scroll provider
│   ├── sections/         # Page sections (Banner, About, Projects, Contact)
│   ├── shared/           # Navbar, Footer, Preloader, Custom Cursor
│   └── ui/               # Animated text, buttons, project thumbnails
├── lib/                  # site config, metadata, navigation, project data
└── utils/                # Utility functions
```

## Credits

Design and animation structure adapted from
[aitezazdev/Portfolio](https://github.com/aitezazdev/Portfolio) (MIT).

## License

Licensed under the MIT License. See [LICENSE](LICENSE) for details.
