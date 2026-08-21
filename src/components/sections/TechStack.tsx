'use client';

import { useRef } from 'react';
import type { IconType } from 'react-icons';
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiOpenjdk,
  SiGo,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiRecoil,
  SiTailwindcss,
  SiGreensock,
  SiNodedotjs,
  SiExpress,
  SiRabbitmq,
  SiJsonwebtokens,
  SiOpenai,
  SiClaude,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiPrisma,
  SiRedis,
  SiAmazondynamodb,
  SiAmazonwebservices,
  SiDocker,
  SiKubernetes,
  SiNginx,
  SiArgo,
  SiHelm,
  SiGithubactions,
  SiGit,
  SiTurborepo,
  SiJest,
  SiPostman,
  SiPrometheus,
  SiGrafana,
} from 'react-icons/si';
import { gsap, useGSAP } from '@/lib/gsap';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';

interface Tech {
  name: string;
  Icon: IconType;
  color: string;
}

interface StackSection {
  id: string;
  title: string;
  technologies: Tech[];
}

const STACK_SECTIONS: StackSection[] = [
  {
    id: 'languages',
    title: 'LANGUAGES',
    technologies: [
      { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Python', Icon: SiPython, color: '#3776AB' },
      { name: 'Java', Icon: SiOpenjdk, color: '#E76F00' },
      { name: 'Go', Icon: SiGo, color: '#00ADD8' },
    ],
  },
  {
    id: 'frontend',
    title: 'FRONTEND',
    technologies: [
      { name: 'React', Icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', Icon: SiNextdotjs, color: '#E8E4DE' },
      { name: 'Redux', Icon: SiRedux, color: '#764ABC' },
      { name: 'Recoil', Icon: SiRecoil, color: '#3578E5' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'GSAP', Icon: SiGreensock, color: '#88CE02' },
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND & AI',
    technologies: [
      { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express.js', Icon: SiExpress, color: '#E8E4DE' },
      { name: 'RabbitMQ', Icon: SiRabbitmq, color: '#FF6600' },
      { name: 'JWT Auth', Icon: SiJsonwebtokens, color: '#D63AFF' },
      { name: 'OpenAI', Icon: SiOpenai, color: '#E8E4DE' },
      { name: 'Claude API', Icon: SiClaude, color: '#D97757' },
    ],
  },
  {
    id: 'data',
    title: 'DATA',
    technologies: [
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
      { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
      { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
      { name: 'Prisma', Icon: SiPrisma, color: '#E8E4DE' },
      { name: 'Redis', Icon: SiRedis, color: '#FF4438' },
      { name: 'DynamoDB', Icon: SiAmazondynamodb, color: '#4053D6' },
    ],
  },
  {
    id: 'cloud',
    title: 'CLOUD & DEVOPS',
    technologies: [
      { name: 'AWS', Icon: SiAmazonwebservices, color: '#FF9900' },
      { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
      { name: 'Kubernetes', Icon: SiKubernetes, color: '#326CE5' },
      { name: 'Nginx', Icon: SiNginx, color: '#009639' },
      { name: 'ArgoCD', Icon: SiArgo, color: '#EF7B4D' },
      { name: 'Helm', Icon: SiHelm, color: '#0F1689' },
      { name: 'GitHub Actions', Icon: SiGithubactions, color: '#2088FF' },
      { name: 'Git', Icon: SiGit, color: '#F05032' },
    ],
  },
  {
    id: 'tools',
    title: 'TOOLS',
    technologies: [
      { name: 'Turborepo', Icon: SiTurborepo, color: '#EF4444' },
      { name: 'Jest', Icon: SiJest, color: '#C21325' },
      { name: 'Postman', Icon: SiPostman, color: '#FF6C37' },
      { name: 'Prometheus', Icon: SiPrometheus, color: '#E6522C' },
      { name: 'Grafana', Icon: SiGrafana, color: '#F46800' },
    ],
  },
];

const TechStack = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const headingText = 'My Tech Stack';
  const descriptionText =
    'The technologies I reach for when designing, building, and shipping backend services, distributed systems, and full-stack products.';

  useGSAP(
    () => {
      sectionRefs.current.forEach((section, index) => {
        if (!section) return;
        const items = section.querySelectorAll('.tech-item');
        const title = titleRefs.current[index];

        gsap.fromTo(
          title,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, ease: 'power2.out',
            scrollTrigger: { trigger: section, start: 'top 90%', end: 'top 70%', scrub: true },
          },
        );
        gsap.fromTo(
          items,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, stagger: 0.2, ease: 'power2.out',
            scrollTrigger: { trigger: section, start: 'top 90%', end: 'top 70%', scrub: true },
          },
        );
      });
    },
    { scope: containerRef },
  );

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(hover: hover)').matches)) return;
    const icon = e.currentTarget.querySelector('svg');
    if (!icon) return;
    gsap.to(icon, { rotation: 360, scale: 1.1, duration: 0.6, ease: 'power2.out' });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(hover: hover)').matches)) return;
    const icon = e.currentTarget.querySelector('svg');
    if (!icon) return;
    gsap.to(icon, { rotation: 0, scale: 1, duration: 0.5, ease: 'power2.inOut' });
  };

  return (
    <section
      ref={containerRef}
      id="TechStack"
      className="bg-ink text-light py-24 md:py-32 rounded-b-4xl overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="mb-14 hidden md:block">
          <AnimatedHeading
            text={headingText}
            className="text-[clamp(2.5rem,7vw,6.5rem)] font-black tracking-tight leading-none uppercase mb-4"
          />
          <ScrollWordReveal
            text={descriptionText}
            offset={['start 0.95', 'end 0.7']}
            className="text-base sm:text-lg md:text-xl text-gray-soft font-sans leading-relaxed"
          />
        </div>

        <div className="mb-10 md:hidden">
          <AnimatedHeading
            text="My Stack"
            className="text-[clamp(2.5rem,7vw,6.5rem)] font-black tracking-tight leading-none uppercase mb-4"
          />
        </div>

        <div className="space-y-24">
          {STACK_SECTIONS.map((stack, index) => (
            <div
              key={stack.id}
              ref={(el) => { sectionRefs.current[index] = el; }}
              className="flex flex-col md:flex-row md:items-start md:justify-between gap-4"
            >
              <h3
                ref={(el) => { titleRefs.current[index] = el; }}
                className="md:w-1/3 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-accent-light tracking-tight font-display uppercase"
              >
                {stack.title}
              </h3>

              <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {stack.technologies.map(({ name, Icon, color }) => (
                  <div
                    key={name}
                    className="tech-item flex min-w-0 items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-300 hover:bg-elevated-dark/40"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="w-10 h-10 flex items-center justify-center relative shrink-0">
                      <Icon
                        aria-label={name}
                        role="img"
                        className="w-7 h-7"
                        style={{ color }}
                      />
                    </div>
                    <p className="min-w-0 text-sm sm:text-base font-mono font-bold text-cream break-words leading-tight">
                      {name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
