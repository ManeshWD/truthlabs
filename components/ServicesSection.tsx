'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FlaskConical, Lightbulb, MessageSquare, GraduationCap, FileText } from 'lucide-react';

const services = [
  {
    icon: FlaskConical,
    name: 'Forensic Analysis & Investigation',
    description:
      'Comprehensive forensic examination across biological, chemical, digital, and physical evidence domains. Each analysis is conducted under chain-of-custody protocols.',
    detail: 'DNA · Documents · Digital · Toxicology · Ballistics',
  },
  {
    icon: Lightbulb,
    name: 'Forensic Consultancy',
    description:
      'Expert guidance for law firms, corporates, and investigative agencies on evidence handling, case strategy, and admissibility of forensic findings in court.',
    detail: 'Civil · Criminal · Corporate',
  },
  {
    icon: MessageSquare,
    name: 'Expert Witness Testimony',
    description:
      'Our scientists provide court testimony before the Supreme Court, High Courts, and trial courts, translating complex forensic findings into clear, legally admissible evidence.',
    detail: 'All court levels · Cross-examination ready',
  },
  {
    icon: GraduationCap,
    name: 'Forensic Education & Training',
    description:
      'Structured programs for law enforcement personnel, legal professionals, and academic institutions on forensic methodology, evidence collection, and scientific interpretation.',
    detail: 'Workshops · Certification programs · Custom modules',
  },
  {
    icon: FileText,
    name: 'Report Preparation',
    description:
      'Detailed, court-ready forensic reports prepared to the exacting standards required by Indian courts. Each report is peer-reviewed and signed by a certified examiner.',
    detail: 'Legally admissible · Peer-reviewed',
  },
];

export default function ServicesSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.services-eyebrow, .services-heading, .services-subtext', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.services-heading',
          start: 'top 85%',
        },
      });

      gsap.from('.service-card', {
        y: 60,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.service-card',
          start: 'top 88%',
        },
      });

      // Horizontal rule draw
      gsap.from('.services-rule', {
        scaleX: 0,
        duration: 1.2,
        ease: 'power3.inOut',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: '.services-rule',
          start: 'top 90%',
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="services"
      style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #EEEEEE' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 40px' }}>
        {/* Header */}
        <div style={{ marginBottom: '72px' }}>
          <p
            className="services-eyebrow"
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#1A3E7A',
              marginBottom: '16px',
            }}
          >
            Our services
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '40px',
              flexWrap: 'wrap',
            }}
          >
            <h2
              className="services-heading"
              style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: 500,
                lineHeight: 1.2,
                color: '#0E1117',
                maxWidth: '520px',
                letterSpacing: '-0.01em',
              }}
            >
              Forensic analysis you can trust in court.
            </h2>
            <p
              className="services-subtext"
              style={{
                fontSize: '14px',
                lineHeight: 1.6,
                color: '#5C5E62',
                maxWidth: '380px',
              }}
            >
              Every examination is conducted by subject-matter specialists with government
              laboratory backgrounds. Our findings have been admitted as evidence in proceedings
              across India&apos;s highest courts.
            </p>
          </div>
        </div>

        <div className="services-rule" style={{ height: '1px', backgroundColor: '#EEEEEE', marginBottom: '0' }} />

        {/* Service list */}
        <div>
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className="service-card"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 2fr 1fr',
                  gap: '48px',
                  padding: '48px 0',
                  borderBottom: '1px solid #EEEEEE',
                  alignItems: 'start',
                }}
              >
                {/* Name + icon */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    <Icon size={22} color="#1A3E7A" strokeWidth={1.5} />
                  </div>
                  <h3
                    style={{
                      fontSize: '16px',
                      fontWeight: 500,
                      lineHeight: 1.3,
                      color: '#0E1117',
                    }}
                  >
                    {service.name}
                  </h3>
                </div>

                {/* Description */}
                <p
                  style={{
                    fontSize: '14px',
                    fontWeight: 400,
                    lineHeight: 1.6,
                    color: '#393C41',
                  }}
                >
                  {service.description}
                </p>

                {/* Detail tag */}
                <p
                  style={{
                    fontSize: '12px',
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: '#5C5E62',
                    textAlign: 'right',
                  }}
                >
                  {service.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div style={{ paddingTop: '48px', display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Request a service consultation
          </button>
        </div>
      </div>
    </section>
  );
}
