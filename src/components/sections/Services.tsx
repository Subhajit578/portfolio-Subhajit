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
    "I build the parts of a product that have to keep working when traffic, untrusted input, or a flaky upstream shows up. That means well-shaped APIs, services that fail gracefully, and infrastructure that is cheap to run and dull to operate.";

  const services = [
    {
      id: '01',
      title: 'Backend & Distributed Systems',
      description:
        'REST APIs and event-driven services designed around clear contracts and honest failure modes. I decouple long-running work from user-facing requests, model data for the queries that actually run, and document every endpoint so the next person is never guessing.',
      items: [
        'Node.js, Express, Go & RabbitMQ Microservices',
        'PostgreSQL / MongoDB Data Modeling & Query Tuning',
        'JWT Auth, RBAC & OpenAPI-Documented REST APIs',
      ],
    },
    {
      id: '02',
      title: 'AI Product Engineering',
      description:
        'Turning LLMs into features that hold up in production. I stream model output into real artifacts, ground retrieval in embeddings rather than keywords, and always build the fallback path for when an upstream API decides to have a bad day.',
      items: [
        'Claude & OpenAI API Integration, Streaming Pipelines',
        'Embeddings & Vector Search (MongoDB Atlas, pgvector)',
        'Content Extraction, Prompt Design & Graceful Fallbacks',
      ],
    },
    {
      id: '03',
      title: 'Cloud, Containers & Sandboxing',
      description:
        'Shipping services to AWS and keeping them isolated, observable, and affordable. I have built hardened Docker sandboxes for running untrusted code and warm-pool orchestrators that take cold starts off the request path entirely.',
      items: [
        'Docker Isolation, Resource Caps & Untrusted Code Execution',
        'AWS EC2, Auto Scaling, Nginx & Wildcard-SSL Routing',
        'GitHub Actions CI/CD with Prometheus & Grafana Monitoring',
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
