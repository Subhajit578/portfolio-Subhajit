'use client';

import React, { useRef, useCallback } from 'react';
import { Link } from 'next-transition-router';
import { gsap, useGSAP } from '@/lib/gsap';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import { getAllExperience } from '@/lib/experience';

const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const items = getAllExperience();

  const descriptionText =
    'Where I have done the work. A product of my own, open source, an enterprise compliance platform, a research lab, and a room full of students on a Thursday night.';

  useGSAP(
    () => {
      const rows = containerRef.current?.querySelectorAll('.exp-row');
      if (!rows?.length) return;
      gsap.fromTo(
        rows,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 78%' },
        },
      );
    },
    { scope: containerRef },
  );

  const handleRowClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const row = e.currentTarget;
    const line = row.querySelector('.exp-hover-line');
    if (line) gsap.to(line, { width: '100%', duration: 0.15, ease: 'power2.out' });
    const scrollY = (window as any).__lenis
      ? Math.round((window as any).__lenis.scroll)
      : Math.round(window.scrollY);
    sessionStorage.setItem('experience-scroll', scrollY.toString());
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full bg-cream text-charcoal overflow-hidden"
    >
      <div className="py-24 md:py-32 px-6 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="mb-8 md:mb-12">
          <AnimatedHeading
            text="EXPERIENCE"
            className="text-[clamp(2.5rem,7vw,6.5rem)] font-black leading-none uppercase text-charcoal"
          />
          <div className="max-w-3xl">
            <ScrollWordReveal
              text={descriptionText}
              offset={['start 0.95', 'end 0.7']}
              highlightColor="#1a1a1a"
              dimColor="rgba(26, 26, 26, 0.25)"
              className="text-base sm:text-lg md:text-xl font-sans leading-relaxed"
            />
          </div>
        </div>

        <hr className="border-t border-border w-full mb-4 hidden md:block" />

        <div className="flex flex-col w-full">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/experience/${item.slug}`}
              onClick={handleRowClick}
              data-cursor="view"
              className="exp-row relative flex flex-col md:flex-row md:items-stretch border-b border-border py-7 md:py-8 md:min-h-[120px] group cursor-pointer no-underline text-inherit"
            >
              <div className="hidden md:block flex-[0_0_80px] font-mono text-[13px] text-gray-soft pt-2 relative h-6 overflow-hidden">
                <span className="block absolute transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0">
                  {item.id}
                </span>
                <span className="block absolute translate-y-full opacity-0 text-accent transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                  →
                </span>
              </div>

              <div className="flex-1 md:pr-8">
                <span className="md:hidden font-mono text-accent text-sm font-black block mb-2">
                  {item.id}
                </span>

                <h3 className="relative text-[clamp(1.9rem,4vw,3.5rem)] font-extrabold uppercase leading-none tracking-tight overflow-hidden">
                  <span className="block text-charcoal select-none">{item.org}</span>
                  <span
                    className="exp-title-overlay block text-accent absolute inset-0 select-none [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)] transition-[clip-path] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
                    aria-hidden="true"
                  >
                    {item.org}
                  </span>
                </h3>

                <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-accent mt-2.5">
                  {item.role}
                </p>

                <p className="md:hidden font-mono text-[11px] uppercase tracking-[0.18em] text-warm mt-2">
                  {item.period}
                  {item.location ? ` · ${item.location}` : ''}
                </p>

                <div className="mt-3 hidden md:flex flex-wrap gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-transparent border border-gray-300 text-warm text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hidden md:flex flex-[0_0_220px] text-right flex-col justify-between items-end py-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gray-mid">
                  {item.period}
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-charcoal group-hover:text-accent transition-colors duration-250 flex items-center gap-1">
                  <span>View Role</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1.5">
                    →
                  </span>
                </span>
              </div>

              <span className="md:hidden font-mono text-xs uppercase tracking-widest text-accent flex items-center gap-1 mt-4">
                <span>View Role</span>
                <span>→</span>
              </span>

              <div className="absolute bottom-0 left-0 h-[2px] bg-accent w-0 exp-hover-line pointer-events-none transition-[width] duration-300 ease-out group-hover:w-full" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
