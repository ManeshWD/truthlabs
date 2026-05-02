'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background Ken Burns — very slow, elegant
      gsap.to(bgRef.current, {
        scale: 1.06,
        duration: 14,
        ease: 'none',
        repeat: -1,
        yoyo: true,
        transformOrigin: 'center center',
      });

      // Entrance sequence
      const tl = gsap.timeline({ delay: 0.4 });

      tl.from(lineRef.current, {
        scaleX: 0,
        duration: 1,
        ease: 'power3.inOut',
        transformOrigin: 'left center',
      })
        .from(
          eyebrowRef.current,
          { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out' },
          '-=0.5'
        )
        .from(
          '.hero-word',
          {
            y: 60,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.08,
          },
          '-=0.4'
        )
        .from(
          subtitleRef.current,
          { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.4'
        )
        .from(
          ctaRef.current,
          { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out' },
          '-=0.5'
        )
        .from(
          scrollRef.current,
          { opacity: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.2'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={rootRef}
      id="hero"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '640px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        backgroundColor: '#0E1117',
      }}
    >
      {/* Background image with Ken Burns */}
      <div
        ref={bgRef}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'url(https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=85)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          willChange: 'transform',
        }}
      />

      {/* Dark overlay — two layers for depth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(14,17,23,0.90) 0%, rgba(14,17,23,0.55) 50%, rgba(14,17,23,0.30) 100%)',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 40px 96px',
          width: '100%',
        }}
      >
        {/* Accent line */}
        <div
          ref={lineRef}
          style={{
            width: '48px',
            height: '2px',
            backgroundColor: '#1A3E7A',
            marginBottom: '28px',
          }}
        />

        {/* Eyebrow */}
        <div
          ref={eyebrowRef}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '24px',
          }}
        >
          <span
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.55)',
            }}
          >
            Est. 2007
          </span>
          <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '12px' }}>·</span>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.55)',
            }}
          >
            Hyderabad, India
          </span>
        </div>

        {/* Headline — word-level stagger */}
        <h1
          ref={titleRef}
          style={{
            fontSize: 'clamp(36px, 5.5vw, 72px)',
            fontWeight: 500,
            lineHeight: 1.1,
            color: '#ffffff',
            marginBottom: '24px',
            maxWidth: '800px',
            letterSpacing: '-0.02em',
          }}
        >
          <span className="hero-word" style={{ display: 'inline-block', marginRight: '0.28em' }}>
            Science
          </span>
          <span className="hero-word" style={{ display: 'inline-block', marginRight: '0.28em' }}>
            in
          </span>
          <span className="hero-word" style={{ display: 'inline-block', marginRight: '0.28em' }}>
            service
          </span>
          <span className="hero-word" style={{ display: 'inline-block', marginRight: '0.28em' }}>
            of
          </span>
          <span
            className="hero-word"
            style={{ display: 'inline-block', color: 'rgba(255,255,255,0.72)' }}
          >
            justice.
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          style={{
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: 1.6,
            color: 'rgba(255,255,255,0.62)',
            marginBottom: '40px',
            maxWidth: '520px',
          }}
        >
          India&apos;s first independent forensic laboratory. Trusted by courts, law enforcement
          agencies, and government bodies across India since 2007.
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}
        >
          <button onClick={scrollToContact} className="btn-primary">
            Request a consultation
            <ArrowRight size={15} strokeWidth={2} />
          </button>
          <button onClick={scrollToServices} className="btn-secondary-light">
            View our services
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        onClick={scrollToServices}
        style={{
          position: 'absolute',
          bottom: '36px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          cursor: 'pointer',
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontSize: '11px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.35)',
            fontWeight: 500,
          }}
        >
          Scroll
        </span>
        <div className="scroll-indicator-inner">
          <ChevronDown size={16} color="rgba(255,255,255,0.4)" strokeWidth={1.5} />
        </div>
      </div>
    </section>
  );
}
