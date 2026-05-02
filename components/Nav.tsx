'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Case types', href: '#case-types' },
  { label: 'Laboratories', href: '#labs' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -24,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.15,
      });
    });

    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    transition: 'background 0.45s ease, border-color 0.45s ease',
    backgroundColor: scrolled ? 'rgba(255,255,255,0.78)' : 'transparent',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
    borderBottom: scrolled ? '1px solid #EEEEEE' : '1px solid transparent',
  };

  const logoColor = scrolled ? '#0E1117' : '#ffffff';
  const linkColor = scrolled ? '#393C41' : 'rgba(255,255,255,0.88)';
  const linkHoverBg = scrolled ? 'rgba(14,17,23,0.05)' : 'rgba(255,255,255,0.12)';

  return (
    <nav ref={navRef} style={navStyle}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 40px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '68px',
          }}
        >
          {/* Wordmark */}
          <button
            onClick={() => scrollTo('#')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 600,
              fontSize: '14px',
              letterSpacing: '0.18em',
              color: logoColor,
              textTransform: 'uppercase',
              transition: 'color 0.45s ease',
              padding: 0,
            }}
          >
            Truth Labs
          </button>

          {/* Desktop links */}
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '2px' }}
            className="hidden md:flex"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px 14px',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: linkColor,
                  borderRadius: '4px',
                  transition: 'color 0.33s ease, background-color 0.33s ease',
                  fontFamily: '"DM Sans", sans-serif',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.backgroundColor = linkHoverBg;
                  el.style.color = scrolled ? '#0E1117' : '#ffffff';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.backgroundColor = 'transparent';
                  el.style.color = linkColor;
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => scrollTo('#contact')}
              className="btn-primary hidden md:inline-flex"
              style={{ padding: '10px 22px', fontSize: '13px' }}
            >
              Request a consultation
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: scrolled ? '#0E1117' : '#ffffff',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div
            style={{
              borderTop: '1px solid #EEEEEE',
              backgroundColor: 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(16px)',
              padding: '8px 0 20px',
            }}
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '12px 16px',
                  fontSize: '15px',
                  fontWeight: 500,
                  color: '#393C41',
                  fontFamily: '"DM Sans", sans-serif',
                  transition: 'background-color 0.2s ease',
                }}
              >
                {link.label}
              </button>
            ))}
            <div style={{ padding: '12px 16px 0' }}>
              <button
                onClick={() => scrollTo('#contact')}
                className="btn-primary"
                style={{ width: '100%' }}
              >
                Request a consultation
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
