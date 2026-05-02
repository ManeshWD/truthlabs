'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';

const labs = [
  {
    city: 'Hyderabad',
    role: 'Headquarters',
    state: 'Telangana',
    year: '2007',
  },
  {
    city: 'Delhi',
    role: 'Regional Laboratory',
    state: 'Delhi NCR',
    year: '2010',
  },
  {
    city: 'Mumbai',
    role: 'Regional Laboratory',
    state: 'Maharashtra',
    year: '2012',
  },
  {
    city: 'Chennai',
    role: 'Regional Laboratory',
    state: 'Tamil Nadu',
    year: '2014',
  },
  {
    city: 'Bengaluru',
    role: 'Regional Laboratory',
    state: 'Karnataka',
    year: '2016',
  },
  {
    city: 'Kolkata',
    role: 'Regional Laboratory',
    state: 'West Bengal',
    year: '2018',
  },
];

export default function LabsSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.labs-header > *', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.labs-header',
          start: 'top 85%',
        },
      });

      gsap.from('.lab-card', {
        y: 40,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.lab-card',
          start: 'top 85%',
        },
      });

      // Pulsing dot animation for HQ
      gsap.to('.hq-dot-ring', {
        scale: 2.2,
        opacity: 0,
        duration: 1.5,
        ease: 'power2.out',
        repeat: -1,
        transformOrigin: 'center center',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="labs"
      style={{ backgroundColor: '#0E1117', borderBottom: '1px solid #1c2030' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 40px' }}>
        {/* Header */}
        <div
          className="labs-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '64px',
            gap: '40px',
            flexWrap: 'wrap',
          }}
        >
          <div>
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
              Laboratories
            </p>
            <h2
              style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: 500,
                lineHeight: 1.2,
                color: '#ffffff',
                maxWidth: '500px',
                letterSpacing: '-0.01em',
              }}
            >
              A national network of forensic laboratories.
            </h2>
          </div>
          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.45)',
              maxWidth: '340px',
            }}
          >
            Six strategically located laboratories ensure timely sample processing and court
            testimony support across India&apos;s major jurisdictions.
          </p>
        </div>

        {/* Labs grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1px',
            backgroundColor: 'rgba(255,255,255,0.08)',
          }}
        >
          {labs.map((lab, i) => (
            <div
              key={i}
              className="lab-card"
              style={{
                backgroundColor: '#0E1117',
                padding: '36px 32px',
                transition: 'background-color 0.33s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#141820';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#0E1117';
              }}
            >
              {/* Pin icon + city */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  marginBottom: '20px',
                }}
              >
                <div style={{ position: 'relative', flexShrink: 0, marginTop: '2px' }}>
                  <MapPin size={18} color={i === 0 ? '#1A3E7A' : 'rgba(255,255,255,0.3)'} strokeWidth={1.5} />
                  {i === 0 && (
                    <span
                      className="hq-dot-ring"
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        border: '1px solid #1A3E7A',
                        display: 'block',
                      }}
                    />
                  )}
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: '20px',
                      fontWeight: 500,
                      color: '#ffffff',
                      letterSpacing: '-0.01em',
                      lineHeight: 1.2,
                      marginBottom: '4px',
                    }}
                  >
                    {lab.city}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.3 }}>
                    {lab.state}
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div
                style={{
                  height: '1px',
                  backgroundColor: 'rgba(255,255,255,0.07)',
                  marginBottom: '20px',
                }}
              />

              {/* Meta */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    color: i === 0 ? '#1A3E7A' : 'rgba(255,255,255,0.35)',
                    letterSpacing: '0.06em',
                  }}
                >
                  {lab.role}
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    color: 'rgba(255,255,255,0.25)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  Est. {lab.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
