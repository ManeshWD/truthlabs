'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Services: [
    'Forensic Analysis',
    'Forensic Consultancy',
    'Expert Witness',
    'Education & Training',
    'Report Preparation',
  ],
  'Case types': [
    'DNA & Biological',
    'Document Examination',
    'Digital Forensics',
    'Toxicology',
    'Ballistics',
  ],
  Company: ['About Truth Labs', 'Laboratories', 'Careers', 'Contact'],
  Legal: ['Privacy policy', 'Terms of service', 'Accreditation'],
};

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.footer-col', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.footer-col',
          start: 'top 92%',
        },
      });

      gsap.from('.footer-bottom', {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.footer-bottom',
          start: 'top 98%',
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const linkMap: Record<string, string> = {
    'Forensic Analysis': '#services',
    'Forensic Consultancy': '#services',
    'Expert Witness': '#services',
    'Education & Training': '#services',
    'Report Preparation': '#services',
    'DNA & Biological': '#case-types',
    'Document Examination': '#case-types',
    'Digital Forensics': '#case-types',
    Toxicology: '#case-types',
    Ballistics: '#case-types',
    'About Truth Labs': '#about',
    Laboratories: '#labs',
    Contact: '#contact',
  };

  return (
    <footer ref={rootRef} style={{ backgroundColor: '#0E1117' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '80px 40px 0' }}>
        {/* Top row: logo + tagline */}
        <div
          className="footer-col"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '64px',
            gap: '40px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: '400px' }}>
            <div
              style={{
                fontFamily: '"DM Sans", sans-serif',
                fontWeight: 600,
                fontSize: '14px',
                letterSpacing: '0.18em',
                color: '#ffffff',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Truth Labs
            </div>
            <p
              style={{
                fontSize: '14px',
                lineHeight: 1.65,
                color: 'rgba(255,255,255,0.38)',
                marginBottom: '24px',
              }}
            >
              India&apos;s first independent forensic laboratory. Science in service of justice since
              2007.
            </p>
            <button
              onClick={() => scrollTo('#contact')}
              className="btn-primary"
              style={{ fontSize: '13px', padding: '10px 22px' }}
            >
              Request a consultation
              <ArrowUpRight size={14} strokeWidth={2} />
            </button>
          </div>

          {/* Accreditation note */}
          <div
            style={{
              padding: '20px 24px',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '4px',
              maxWidth: '320px',
            }}
          >
            <p
              style={{
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.3)',
                marginBottom: '10px',
              }}
            >
              Accreditation
            </p>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>
              Recognised by the Supreme Court of India and admitted as expert evidence in High Court
              proceedings across multiple jurisdictions.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="footer-col"
          style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.08)', marginBottom: '48px' }}
        />

        {/* Link columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '40px',
            marginBottom: '64px',
          }}
        >
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer-col">
              <p
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.35)',
                  marginBottom: '20px',
                }}
              >
                {category}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => linkMap[link] && scrollTo(linkMap[link])}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: linkMap[link] ? 'pointer' : 'default',
                        padding: 0,
                        fontSize: '13px',
                        color: 'rgba(255,255,255,0.5)',
                        fontFamily: '"DM Sans", sans-serif',
                        transition: 'color 0.25s ease',
                        textAlign: 'left',
                      }}
                      onMouseEnter={(e) => {
                        if (linkMap[link]) e.currentTarget.style.color = 'rgba(255,255,255,0.9)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                      }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="footer-bottom"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '24px 40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)', lineHeight: 1.5 }}>
            © {new Date().getFullYear()} Truth Labs Pvt. Ltd. All rights reserved.
          </p>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.2)', lineHeight: 1.5 }}>
            Hyderabad · Delhi · Mumbai · Chennai · Bengaluru · Kolkata
          </p>
        </div>
      </div>
    </footer>
  );
}
