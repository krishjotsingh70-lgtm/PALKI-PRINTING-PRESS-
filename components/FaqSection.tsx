'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is the Minimum Order Quantity (MOQ) for custom printed boxes?',
      a: 'Our standard Minimum Order Quantity (MOQ) for custom velvet, rigid magnetic, and sweets boxes is 100 units. For stock or sample orders, smaller quantities are available upon request.'
    },
    {
      q: 'Are your sweet & mithai box partition trays food-grade safe?',
      a: 'Yes, absolutely! All our sweets and mithai box inner trays, partitions, and parchment sheets are 100% US-FDA and FSSAI certified food-grade, greaseproof, and odor-free.'
    },
    {
      q: 'How long does custom sample production and bulk manufacturing take?',
      a: 'Digital 3D proofs are delivered within 4 to 12 hours. Express physical sample kits ship within 48 hours. Bulk production typically takes 7 to 12 business days depending on order volume.'
    },
    {
      q: 'Can we customize the exact box size and foil monogram color?',
      a: 'Yes! We create 100% bespoke box dimensions tailored to your exact sweets, dry fruit jars, or wedding cards. You can pick from 24K Champagne Gold, Rose Gold, Silver, Bronze, or Blind Deboss foil stamping.'
    },
    {
      q: 'Do you offer international door-to-door shipping for weddings?',
      a: 'Yes, we regularly ship custom wedding chests and sweets boxes globally (US, UK, UAE, Canada, Australia) with insured express air freight.'
    }
  ];

  return (
    <section id="faq" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container" style={{ maxWidth: '850px' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="badge-gold">Common Queries</span>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3rem)',
              fontWeight: 700,
              color: 'var(--bg-dark)',
              marginTop: '0.8rem',
              marginBottom: '1rem',
            }}
          >
            Frequently Asked Questions
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Everything you need to know about custom box manufacturing, food-grade certifications, and delivery timelines.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                border: openIdx === idx ? '1px solid var(--gold-primary)' : '1px solid var(--border-light)',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
              }}
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                style={{
                  width: '100%',
                  padding: '1.4rem 1.8rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: 'var(--bg-dark)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <HelpCircle size={20} color="var(--gold-primary)" />
                  {faq.q}
                </div>
                <ChevronDown
                  size={20}
                  color="var(--gold-primary)"
                  style={{
                    transform: openIdx === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease',
                    flexShrink: 0,
                  }}
                />
              </button>

              {openIdx === idx && (
                <div style={{ padding: '0 1.8rem 1.5rem 3.4rem', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
