'use client';

import { Link } from 'next-transition-router';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import { FaArrowUp } from 'react-icons/fa';
import { ExperienceItem } from '@/lib/experience';
import { site } from '@/lib/site';

export default function ExperienceDetails({ item }: { item: ExperienceItem }) {
  const scrollToTop = () => {
    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-[#080807] text-white px-6 sm:px-8 md:px-12 lg:px-16 py-12 md:py-20 relative">
      <div className="max-w-6xl mx-auto">
        <div>
          <Link
            href="/#experience"
            className="inline-flex items-center gap-2.5 text-muted hover:text-white transition-all duration-300 group mb-8 md:mb-12"
          >
            <span className="text-base md:text-xl transform group-hover:-translate-x-1 transition-transform duration-300">
              ←
            </span>
            <span className="font-mono text-xs md:text-sm uppercase tracking-widest">
              Back to Experience
            </span>
          </Link>
        </div>

        <div className="mb-8 md:mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
            <div className="flex-1 w-full text-center md:text-left">
              <AnimatedHeading
                text={item.org}
                className="text-[clamp(1.75rem,5vw,3.8rem)] font-black tracking-tight leading-[1.15] uppercase text-white text-center md:text-left"
                containerClassName="mb-0 text-center md:text-left"
                showLine={false}
              />
              <p className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-accent mt-3">
                {item.role}
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-1.5 shrink-0">
              <span className="font-mono text-xs uppercase tracking-widest text-warm">
                {item.period}
              </span>
              {item.location && (
                <span className="font-mono text-xs uppercase tracking-widest text-warm">
                  {item.location}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
          <div className="md:col-span-4 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-warm block mb-3">
                Tech Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {item.tech?.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg bg-surface-mid border border-white/[0.08] text-cream"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-8 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-warm block mb-2">
                Role
              </span>
              <ScrollWordReveal
                text={item.summary ?? item.subtitle}
                offset={['start 0.95', 'end 0.65']}
                className="text-sm sm:text-base md:text-lg text-light/80 font-sans leading-relaxed"
              />
            </div>

            {item.points?.length > 0 && (
              <div className="pt-4">
                <span className="font-mono text-xs uppercase tracking-widest text-warm block mb-3">
                  Key Contributions
                </span>
                <ul className="space-y-3">
                  {item.points.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm sm:text-base text-light/80 font-sans leading-relaxed"
                    >
                      <span className="text-accent mt-1.5 text-xs flex-shrink-0">◆</span>
                      <ScrollWordReveal
                        text={point}
                        offset={['start 0.95', 'end 0.7']}
                        className="inline-flex flex-wrap flex-1"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="relative flex justify-center py-8">
          <div className="text-center flex flex-col items-center">
            <ScrollWordReveal
              text="Want to talk about this work?"
              offset={['start 0.95', 'end 0.75']}
              className="text-muted text-lg justify-center mb-1"
            />
            <a
              href={`mailto:${site.email}`}
              className="text-xl font-semibold text-[#bab6b3] hover:text-[#d4d2d0] transition"
            >
              {site.email}
            </a>
          </div>
          <button
            onClick={scrollToTop}
            className="absolute right-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-elevated-dark border border-border-subtler flex items-center justify-center text-muted hover:text-accent hover:border-accent hover:bg-accent/10 transition-all duration-300 group focus:outline-none"
            aria-label="Scroll to top"
          >
            <FaArrowUp className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
}
