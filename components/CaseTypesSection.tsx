'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const caseTypes = [
  'DNA & Biological Analysis',
  'Document & Handwriting Examination',
  'Digital & Cyber Forensics',
  'Toxicology & Narcotics',
  'Ballistics & Firearms',
  'Fingerprint Analysis',
  'Audio & Video Analysis',
  'Questioned Documents',
  'Serology',
  'Explosive Residue',
  'Soil & Mineral Analysis',
  'Trace Evidence',
  'Fire & Arson Investigation',
  'Tool Mark Examination',
  'Paint & Glass Analysis',
];

export default function CaseTypesSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.casetypes-header > *', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.casetypes-header',
          start: 'top 85%',
        },
      });

      gsap.from('.case-tag', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.04,
        scrollTrigger: {
          trigger: '.case-tag',
          start: 'top 88%',
        },
      });

      gsap.from('.casetypes-note', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.casetypes-note',
          start: 'top 90%',
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="case-types"
      style={{ backgroundColor: '#F4F4F4', borderBottom: '1px solid #EEEEEE' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 40px' }}>
        <div
          className="casetypes-header"
          style={{ marginBottom: '56px', maxWidth: '620px' }}
        >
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
            Case types
          </p>
          <h2
            style={{
              fontSize: 'clamp(24px, 3vw, 34px)',
              fontWeight: 500,
              lineHeight: 1.2,
              color: '#0E1117',
              letterSpacing: '-0.01em',
              marginBottom: '16px',
            }}
          >
            Scientific rigour across every forensic discipline.
          </h2>
          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.6,
              color: '#5C5E62',
            }}
          >
            Our multi-disciplinary team covers the full spectrum of forensic science, from
            biological evidence to digital investigation.
          </p>
        </div>

        {/* Tag grid */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '56px',
          }}
        >
          {caseTypes.map((type, i) => (
            <div
              key={i}
              className="case-tag"
              style={{
                padding: '10px 18px',
                backgroundColor: '#ffffff',
                border: '1px solid #D0D1D2',
                borderRadius: '2px',
                fontSize: '13px',
                fontWeight: 400,
                lineHeight: 1.45,
                color: '#393C41',
                transition: 'border-color 0.33s ease, color 0.33s ease, background-color 0.33s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#1A3E7A';
                e.currentTarget.style.color = '#1A3E7A';
                e.currentTarget.style.backgroundColor = 'rgba(26,62,122,0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#D0D1D2';
                e.currentTarget.style.color = '#393C41';
                e.currentTarget.style.backgroundColor = '#ffffff';
              }}
            >
              {type}
            </div>
          ))}
        </div>

        <p
          className="casetypes-note"
          style={{
            fontSize: '13px',
            color: '#8E8E8E',
            lineHeight: 1.5,
          }}
        >
          Not sure which category applies to your case?{' '}
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#1A3E7A',
              fontSize: '13px',
              fontWeight: 500,
              fontFamily: 'inherit',
              padding: 0,
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
            }}
          >
            Request a consultation
          </button>{' '}
          and our team will advise you.
        </p>
      </div>
    </section>
  );
}
