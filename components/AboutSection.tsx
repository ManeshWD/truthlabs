'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Award, Users } from 'lucide-react';

const pillars = [
  {
    icon: Shield,
    title: 'Independence',
    text: 'No affiliation with any government body, law enforcement agency, or legal party. Our neutrality is the foundation of our credibility.',
  },
  {
    icon: Award,
    title: 'Expertise',
    text: "Founded by retired Directors of Central and State Forensic Science Laboratories — professionals who shaped India's forensic standards.",
  },
  {
    icon: Users,
    title: 'Accountability',
    text: 'Every report carries the signature of a named examiner who stands behind the findings in court. Science, not opinion.',
  },
];

export default function AboutSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Image panel
      gsap.from('.about-image', {
        x: -40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top 85%',
        },
      });

      // Text content
      gsap.from('.about-text-block > *', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.about-text-block',
          start: 'top 85%',
        },
      });

      // Pillar cards
      gsap.from('.pillar-card', {
        y: 40,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.pillar-card',
          start: 'top 88%',
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="about"
      style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #EEEEEE' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 40px' }}>
        {/* Two-col layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
            marginBottom: '80px',
          }}
          className="about-grid"
        >
          {/* Image */}
          <div
            className="about-image"
            style={{
              position: 'relative',
              aspectRatio: '4/3',
              borderRadius: '12px',
              overflow: 'hidden',
              backgroundColor: '#0E1117',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=960&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            {/* Subtle overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(14,17,23,0.25)',
              }}
            />
            {/* Year badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '24px',
                left: '24px',
                backgroundColor: 'rgba(14,17,23,0.75)',
                backdropFilter: 'blur(8px)',
                padding: '12px 18px',
                borderRadius: '4px',
              }}
            >
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', marginBottom: '4px', textTransform: 'uppercase' }}>
                Founded
              </p>
              <p style={{ fontSize: '22px', fontWeight: 500, color: '#ffffff', lineHeight: 1 }}>
                2007
              </p>
            </div>
          </div>

          {/* Text */}
          <div className="about-text-block">
            <p
              style={{
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#1A3E7A',
                marginBottom: '16px',
              }}
            >
              About Truth Labs
            </p>
            <h2
              style={{
                fontSize: 'clamp(24px, 2.8vw, 34px)',
                fontWeight: 500,
                lineHeight: 1.2,
                color: '#0E1117',
                letterSpacing: '-0.01em',
                marginBottom: '24px',
              }}
            >
              Founded by experts who shaped India&apos;s forensic science.
            </h2>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.7,
                color: '#393C41',
                marginBottom: '20px',
              }}
            >
              In 2007, a team of retired Directors and senior scientists from India&apos;s Central and
              State Forensic Science Laboratories established Truth Labs in Hyderabad — India&apos;s
              first fully independent private forensic laboratory.
            </p>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.7,
                color: '#393C41',
                marginBottom: '36px',
              }}
            >
              The founders brought decades of institutional experience and a mandate to provide
              the judiciary, law enforcement, and the public with access to rigorous, impartial
              forensic science — free from institutional pressure.
            </p>
            <div
              style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Request a consultation
              </button>
              <button
                onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary-dark"
              >
                View our services
              </button>
            </div>
          </div>
        </div>

        {/* Three pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0',
            borderTop: '1px solid #EEEEEE',
          }}
          className="pillars-grid"
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="pillar-card"
                style={{
                  padding: '48px 40px 48px 0',
                  borderLeft: i > 0 ? '1px solid #EEEEEE' : 'none',
                  paddingLeft: i > 0 ? '40px' : 0,
                }}
              >
                <Icon size={22} color="#1A3E7A" strokeWidth={1.5} style={{ marginBottom: '20px' }} />
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 500,
                    color: '#0E1117',
                    marginBottom: '12px',
                  }}
                >
                  {pillar.title}
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: 1.6,
                    color: '#5C5E62',
                  }}
                >
                  {pillar.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trusted by section */}
      <div style={{ backgroundColor: '#F4F4F4', borderTop: '1px solid #EEEEEE' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '56px 40px' }}>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#8E8E8E',
              textAlign: 'center',
              marginBottom: '36px',
            }}
          >
            Trusted by India&apos;s highest institutions
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '8px 32px',
            }}
          >
            {[
              'Supreme Court of India',
              'High Courts',
              'Central Bureau of Investigation',
              'Directorate of Revenue Intelligence',
              'Income Tax Department',
              'State Police Departments',
              'Corporates & Private Clients',
            ].map((client, i) => (
              <span
                key={i}
                style={{
                  fontSize: '13px',
                  color: '#8E8E8E',
                  lineHeight: 2,
                  whiteSpace: 'nowrap',
                }}
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
