'use client';

import Image from 'next/image';

interface ProjectThumbProps {
  src: string;
  title: string;
  index: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Renders a project thumbnail, or a typographic title card when the project
 * has no screenshot yet. Drop images into `public/images/` and list them on the
 * project in `src/lib/projects.ts` to replace the placeholder.
 */
export default function ProjectThumb({
  src,
  title,
  index,
  sizes,
  priority = false,
  className = 'object-cover object-top',
}: ProjectThumbProps) {
  if (!src) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface-mid select-none">
        <span className="font-mono text-xs sm:text-sm text-accent tracking-[0.2em]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="font-display text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-cream/90 text-center px-6 leading-none">
          {title}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-warm/60">
          View case study
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={title}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
