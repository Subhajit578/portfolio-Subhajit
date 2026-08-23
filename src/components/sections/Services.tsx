'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.innerWidth < 768) return;
    const ctx = gsap.context(() => {
      const allSections = servicesRef.current.filter(Boolean);
      const pinOffset = 50;
      allSections.forEach((section, index) => {
        ScrollTrigger.create({
          trigger: section,
          start: `top ${pinOffset + index * 100}px`,
          endTrigger: allSections[allSections.length - 1],
          end: 'bottom bottom',
          pin: true,
          pinSpacing: false,
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const headingText = 'What I Do';
  const descriptionText =
    'I specialize in building the backend systems and infrastructure that products quietly depend on. Whether it is for a business, a startup, or a product team, my job is to make sure the things people rely on keep running.';

  const services = [
    {
      id: '01',
      title: 'Backend Development',
      description:
        'I design and build the APIs and services the rest of a product sits on top of. That means clear contracts, data models shaped around the queries that actually run, and behaviour that stays predictable when something upstream fails. I have done this both at work on an enterprise compliance platform and across my own projects, in Node, Express, and Go.',
      items: [
        'REST APIs and Microservices',
        'Event Driven Services with RabbitMQ',
        'PostgreSQL and MongoDB Data Modeling',
        'Query Tuning and Indexing',
        'JWT Auth and Role Based Access Control',
      ],
    },
    {
      id: '02',
      title: 'Cloud and DevOps',
      description:
        'I get services onto the cloud and keep them there. Containers, automated deploys, and enough monitoring to know something is wrong before a user has to tell me. I care about the unglamorous parts too, like isolating what runs where, capping what a process is allowed to consume, and reclaiming what is idle so the bill stays sane.',
      items: [
        'Docker and Multi Stage Builds',
        'Kubernetes, Helm and ArgoCD',
        'AWS EC2, Auto Scaling and Nginx',
        'GitHub Actions CI/CD Pipelines',
        'Prometheus and Grafana Monitoring',
      ],
    },
    {
      id: '03',
      title: 'AI Integration',
      description:
        'I add AI features that hold up outside a demo. That means streaming model output as it arrives instead of making people wait, grounding search in embeddings so it matches meaning rather than exact words, and always writing the fallback path for when an upstream API has a bad day.',
      items: [
        'Claude and OpenAI API Integration',
        'Streaming Responses and Token Parsing',
        'Vector Search and Semantic Retrieval',
        'Content Extraction Pipelines',
        'Prompt Design and Graceful Fallbacks',
      ],
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="min-h-screen bg-ink text-light py-24 md:py-32 px-6 sm:px-8 md:px-12 lg:px-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 md:mb-20">
          <AnimatedHeading
            text={headingText}
            className="text-[clamp(2.5rem,7vw,6.5rem)] font-black tracking-tight leading-none uppercase mb-4"
          />

          <div className="grid md:grid-cols-12 gap-4 md:gap-8">
            <div className="md:col-start-6 md:col-span-7 flex flex-col md:flex-row gap-3 md:gap-10">
              <span className="text-accent-light uppercase text-sm md:text-base font-bold tracking-[0.2em] whitespace-nowrap">
                (Services)
              </span>

              <ScrollWordReveal
                text={descriptionText}
                offset={['start 0.95', 'end 0.65']}
                className="max-w-2xl text-base sm:text-lg md:text-xl text-gray-soft font-sans leading-relaxed"
              />
            </div>
          </div>
        </div>

        <div className="relative pb-8 md:pb-24">
          {services.map((service, index) => (
            <div
              key={service.id}
              ref={(el) => {
                servicesRef.current[index] = el;
              }}
              className="bg-ink pb-16 md:pb-32"
              style={{ zIndex: index + 1 }}
            >
              <div className="grid md:grid-cols-12 gap-4 items-center py-4 md:py-8 border-t border-border-subtle">
                <h3
                  className="font-display md:col-span-9 md:col-start-2 text-light font-bold text-2xl sm:text-2xl md:text-4xl lg:text-5xl leading-none"
                  style={{ transform: 'translateY(-0.1em)' }}
                >
                  {service.title}
                </h3>
              </div>

              <div className="grid md:grid-cols-12 gap-4 md:gap-8 pt-4 md:pt-6">
                <div className="md:col-span-7 md:col-start-6 space-y-4 md:space-y-6">
                  <ScrollWordReveal
                    text={service.description}
                    offset={['start 0.95', 'end 0.7']}
                    className="text-gray-soft text-base sm:text-base md:text-lg leading-relaxed font-sans"
                  />

                  <div className="divide-y divide-border-subtle">
                    {service.items.map((item, i) => (
                      <div key={i} className="py-3 flex items-center gap-3 md:gap-4">
                        <span className="text-accent-light text-xs md:text-sm font-mono font-bold">
                          0{i + 1}
                        </span>
                        <span className="text-base sm:text-base md:text-lg font-bold font-sans text-light">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
