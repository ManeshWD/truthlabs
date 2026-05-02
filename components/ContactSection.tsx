'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';

const serviceOptions = [
  'Select a service',
  'Forensic Analysis & Investigation',
  'Forensic Consultancy',
  'Expert Witness Testimony',
  'Forensic Education & Training',
  'Report Preparation',
  'Other / Not sure',
];

export default function ContactSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.contact-header > *', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.contact-header',
          start: 'top 85%',
        },
      });

      gsap.from('.contact-form-field', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: {
          trigger: '.contact-form-field',
          start: 'top 88%',
        },
      });

      gsap.from('.contact-info-item', {
        x: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.contact-info-item',
          start: 'top 88%',
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section
      ref={rootRef}
      id="contact"
      style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #EEEEEE' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 40px' }}>
        {/* Header */}
        <div className="contact-header" style={{ marginBottom: '64px', maxWidth: '600px' }}>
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
            Get in touch
          </p>
          <h2
            style={{
              fontSize: 'clamp(26px, 3vw, 38px)',
              fontWeight: 500,
              lineHeight: 1.15,
              color: '#0E1117',
              letterSpacing: '-0.01em',
              marginBottom: '16px',
            }}
          >
            Request a consultation.
          </h2>
          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.65,
              color: '#5C5E62',
            }}
          >
            Submit your enquiry and a specialist will respond within one business day. All
            communications are treated with strict confidentiality.
          </p>
        </div>

        {/* Two-col: form + info */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '80px',
            alignItems: 'start',
          }}
        >
          {/* Form */}
          <div>
            {submitted ? (
              <div
                style={{
                  padding: '48px',
                  backgroundColor: '#F4F4F4',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '16px',
                  borderRadius: '4px',
                }}
              >
                <CheckCircle size={40} color="#1A3E7A" strokeWidth={1.5} />
                <h3 style={{ fontSize: '20px', fontWeight: 500, color: '#0E1117' }}>
                  Enquiry received
                </h3>
                <p style={{ fontSize: '14px', color: '#5C5E62', lineHeight: 1.6, maxWidth: '360px' }}>
                  Thank you for contacting Truth Labs. A specialist will review your enquiry and
                  respond within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                    marginBottom: '0',
                  }}
                >
                  <div className="contact-form-field" style={{ gridColumn: '1 / 2' }}>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '12px',
                        fontWeight: 500,
                        color: '#0E1117',
                        marginBottom: '8px',
                        letterSpacing: '0.02em',
                      }}
                    >
                      Full name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      className="form-input"
                    />
                  </div>

                  <div className="contact-form-field" style={{ gridColumn: '2 / 3' }}>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '12px',
                        fontWeight: 500,
                        color: '#0E1117',
                        marginBottom: '8px',
                        letterSpacing: '0.02em',
                      }}
                    >
                      Organisation
                    </label>
                    <input
                      type="text"
                      placeholder="Law firm, company, or individual"
                      className="form-input"
                    />
                  </div>

                  <div className="contact-form-field">
                    <label
                      style={{
                        display: 'block',
                        fontSize: '12px',
                        fontWeight: 500,
                        color: '#0E1117',
                        marginBottom: '8px',
                        letterSpacing: '0.02em',
                      }}
                    >
                      Email address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="form-input"
                    />
                  </div>

                  <div className="contact-form-field">
                    <label
                      style={{
                        display: 'block',
                        fontSize: '12px',
                        fontWeight: 500,
                        color: '#0E1117',
                        marginBottom: '8px',
                        letterSpacing: '0.02em',
                      }}
                    >
                      Phone number
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 00000 00000"
                      className="form-input"
                    />
                  </div>

                  <div className="contact-form-field" style={{ gridColumn: '1 / -1' }}>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '12px',
                        fontWeight: 500,
                        color: '#0E1117',
                        marginBottom: '8px',
                        letterSpacing: '0.02em',
                      }}
                    >
                      Service required
                    </label>
                    <select className="form-select">
                      {serviceOptions.map((opt, i) => (
                        <option key={i} value={i === 0 ? '' : opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="contact-form-field" style={{ gridColumn: '1 / -1' }}>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '12px',
                        fontWeight: 500,
                        color: '#0E1117',
                        marginBottom: '8px',
                        letterSpacing: '0.02em',
                      }}
                    >
                      Brief description of your case
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Describe the nature of the case, the evidence involved, and any specific questions you need answered."
                      className="form-input"
                      style={{ resize: 'vertical', minHeight: '120px' }}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                    style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'wait' : 'pointer' }}
                  >
                    {loading ? 'Submitting…' : 'Submit enquiry'}
                    {!loading && <ArrowRight size={15} strokeWidth={2} />}
                  </button>
                  <p style={{ fontSize: '12px', color: '#8E8E8E', lineHeight: 1.5 }}>
                    All communications are treated with strict confidentiality.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div style={{ paddingTop: '0' }}>
            <p
              style={{
                fontSize: '13px',
                fontWeight: 500,
                color: '#0E1117',
                marginBottom: '28px',
                letterSpacing: '0.02em',
              }}
            >
              Contact information
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <div className="contact-info-item">
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <Mail size={16} color="#5C5E62" strokeWidth={1.5} style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: '12px', color: '#8E8E8E', marginBottom: '4px' }}>Email</p>
                    <a
                      href="mailto:info@truthlabs.in"
                      style={{
                        fontSize: '14px',
                        color: '#0E1117',
                        textDecoration: 'none',
                        fontWeight: 500,
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#1A3E7A')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#0E1117')}
                    >
                      info@truthlabs.in
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-info-item">
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <Phone size={16} color="#5C5E62" strokeWidth={1.5} style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: '12px', color: '#8E8E8E', marginBottom: '4px' }}>Phone</p>
                    <a
                      href="tel:+914023456789"
                      style={{
                        fontSize: '14px',
                        color: '#0E1117',
                        textDecoration: 'none',
                        fontWeight: 500,
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#1A3E7A')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#0E1117')}
                    >
                      +91 40 2345 6789
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-info-item">
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <MapPin size={16} color="#5C5E62" strokeWidth={1.5} style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: '12px', color: '#8E8E8E', marginBottom: '4px' }}>
                      Headquarters
                    </p>
                    <p style={{ fontSize: '14px', color: '#0E1117', lineHeight: 1.6, fontWeight: 500 }}>
                      Truth Labs Pvt. Ltd.
                    </p>
                    <p style={{ fontSize: '13px', color: '#5C5E62', lineHeight: 1.6 }}>
                      Hyderabad, Telangana
                      <br />
                      India — 500 034
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: '1px', backgroundColor: '#EEEEEE', margin: '36px 0' }} />

            <p style={{ fontSize: '12px', color: '#8E8E8E', lineHeight: 1.65 }}>
              For urgent matters relating to ongoing criminal investigations, please call directly.
              Responses are guaranteed within one business day for all email enquiries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
