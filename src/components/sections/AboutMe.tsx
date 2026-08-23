'use client';

import React, { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import Image from 'next/image';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import { site } from '@/lib/site';

const About = () => {
  const headingText = 'Who Am I';
  const descriptionText =
    ' I am a software developer driven by a passion for building things that work reliably, age well, and earn their place with the people using them.';
  const aboutMeText = `I am a recent Computer Science graduate from Iowa State University, and I have spent the last two years building backends that hold up under real load. To me, software is more than code in an editor. It is about building something that makes technology feel effortless and genuinely helps people in their daily life.

My journey in CS began with right clicking a web page and hitting inspect. Over time that curiosity turned into a real interest in how a system behaves under pressure, how a service stays up for people all over the world, and how it answers just as quickly whether someone is next door or on the other side of the planet.

These days I am drawn to backend and infrastructure work, where those questions actually get answered. I contribute to open source most months, and most weeks I spend an evening reading about quantum computing and Web3. Away from the screen, I cook.

Whether I am scaling a service, designing an architecture, or building a backend that has to stay up, my core focus does not change. Make it reliable, make it easier for the people who depend on it, and leave things better than I found them.`
  const sectionRef = useRef<HTMLDivElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useGSAP(
    () => {
      gsap.fromTo(
        '.about-image-wrapper',
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: '.about-image-wrapper',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        },
      );
      gsap.fromTo(
        '.about-label',
        { opacity: 0, letterSpacing: '0.45em' },
        {
          opacity: 1,
          letterSpacing: '0.3em',
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-label',
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <div className="bg-cream">
      <section
        ref={sectionRef}
        id="about"
        className="min-h-screen bg-ink text-light py-24 md:py-32 rounded-t-4xl overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="mb-10 md:mb-20">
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

          <div className="grid grid-cols-12 gap-6 md:gap-8 pb-20 items-center">
            <div className="col-span-12 md:col-span-5 lg:col-span-5 flex items-center justify-center">
              <div className="about-image-wrapper relative group w-full max-w-[350px] md:max-w-[380px] h-[360px] md:h-[480px] bg-elevated-dark rounded-2xl overflow-hidden border border-border-subtler shadow-2xl [will-change:transform,opacity]">
                {imageFailed ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-elevated-dark">
                    <span className="font-display text-6xl font-black text-accent/70 select-none">
                      SG
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-warm/70 text-center px-6">
                      Add public{site.profileImage}
                    </span>
                  </div>
                ) : (
                  <Image
                    src={site.profileImage}
                    alt={site.name}
                    fill
                    sizes="(max-width: 768px) 350px, 380px"
                    priority
                    onError={() => setImageFailed(true)}
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            <div className="col-span-12 md:col-span-7 lg:col-span-6 md:col-start-6 lg:col-start-7 flex flex-col justify-center space-y-8">
              <span className="about-label text-sm sm:text-base md:text-base text-warm uppercase tracking-[0.3em] font-medium text-center md:text-left inline-block">
                (About Me)
              </span>
              <div className="space-y-6">
                {aboutMeText.split('\n\n').map((p, i) => (
                  <ScrollWordReveal
                    key={i}
                    text={p}
                    offset={['start 0.92', 'end 0.65']}
                    className="text-base sm:text-lg md:text-lg leading-relaxed font-sans"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
