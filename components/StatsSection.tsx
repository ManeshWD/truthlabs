'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const stats = [
  { value: 25000, suffix: '+', label: 'Cases handled', note: 'Since 2007' },
  { value: 19, suffix: '', label: 'Years of service', note: 'Founded 2007' },
  { value: 6, suffix: '', label: 'Laboratory locations', note: 'Across India' },
  { value: 200, suffix: '+', label: 'Expert analysts', note: 'Multidisciplinary' },
];

export default function StatsSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Section reveal
      gsap.from('.stats-heading', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stats-heading',
          start: 'top 85%',
        },
      });

      // Stagger card entrance
      gsap.from('.stat-card', {
        y: 48,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.stat-card',
          start: 'top 85%',
        },
      });

      // Counter animations
      document.querySelectorAll('.stat-number').forEach((el) => {
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2.2,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.floor(obj.val).toLocaleString('en-IN');
          },
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="stats"
      style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #EEEEEE',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '88px 40px',
        }}
      >
        {/* Heading */}
        <div className="stats-heading" style={{ marginBottom: '64px', maxWidth: '560px' }}>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#1A3E7A',
              marginBottom: '12px',
            }}
          >
            By the numbers
          </p>
          <h2
            style={{
              fontSize: '28px',
              fontWeight: 500,
              lineHeight: 1.25,
              color: '#0E1117',
              letterSpacing: '-0.01em',
            }}
          >
            A track record built on evidence, not reputation.
          </h2>
        </div>

        {/* Stats grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '0',
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-card"
              style={{
                padding: '40px 40px 40px 0',
                borderLeft: i === 0 ? 'none' : '1px solid #EEEEEE',
                paddingLeft: i === 0 ? 0 : '40px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '2px',
                  marginBottom: '8px',
                }}
              >
                <span
                  className="stat-number"
                  data-target={stat.value}
                  style={{
                    fontSize: '52px',
                    fontWeight: 500,
                    lineHeight: 1.05,
                    color: '#0E1117',
                    letterSpacing: '-0.03em',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  0
                </span>
                <span
                  style={{
                    fontSize: '28px',
                    fontWeight: 500,
                    color: '#1A3E7A',
                    lineHeight: 1,
                  }}
                >
                  {stat.suffix}
                </span>
              </div>
              <p
                style={{
                  fontSize: '15px',
                  fontWeight: 500,
                  color: '#0E1117',
                  marginBottom: '4px',
                  lineHeight: 1.3,
                }}
              >
                {stat.label}
              </p>
              <p
                style={{
                  fontSize: '13px',
                  color: '#5C5E62',
                  lineHeight: 1.45,
                }}
              >
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
