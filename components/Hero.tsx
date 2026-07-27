'use client';

import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Award, Box, Package } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onConfiguratorClick: () => void;
}

export default function Hero({ onExploreClick, onConfiguratorClick }: HeroProps) {
  return (
    <section
      style={{
        paddingTop: '8rem',
        paddingBottom: '5rem',
        background: 'linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Decorative Gold Orbs */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, rgba(253, 251, 247, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2.5rem', alignItems: 'center' }}>
          
          {/* Left Text Content */}
          <div style={{ gridColumn: 'span 12' }} className="hero-left">
            <div style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span className="badge-gold">
                <Sparkles size={14} style={{ display: 'inline', marginRight: '4px' }} />
                Handcrafted Bespoke Packaging
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
                fontWeight: 700,
                color: 'var(--bg-dark)',
                lineHeight: 1.12,
                marginBottom: '1.5rem',
              }}
            >
              Crafting Unforgettable <br />
              <span className="gold-gradient-text">First Impressions</span> for Your Celebrations.
            </h1>

            <p
              style={{
                fontSize: '1.15rem',
                color: 'var(--text-muted)',
                marginBottom: '2.5rem',
                maxWidth: '600px',
                lineHeight: 1.65,
              }}
            >
              Custom luxury <strong>Wedding Favor Boxes</strong>, <strong>Mithai & Sweets Chests</strong>, and <strong>Rigid Magnetic Boxes</strong> tailored with velvet finishes, metallic foil stamping, and food-safe partitions.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '3.5rem' }}>
              <button onClick={onConfiguratorClick} className="btn-gold" style={{ fontSize: '1rem', padding: '0.95rem 2rem' }}>
                <Box size={18} />
                Instant Box Configurator
                <ArrowRight size={18} />
              </button>

              <button onClick={onExploreClick} className="btn-outline-gold" style={{ fontSize: '1rem', padding: '0.95rem 2rem' }}>
                Explore 2026 Collections
              </button>
            </div>

            {/* Trust Markers */}
            <div style={{ display: 'flex', gap: '2rem', borderTop: '1px solid var(--border-gold)', paddingTop: '2rem' }}>
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--bg-dark)' }}>
                  500+
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Royal Weddings Served</div>
              </div>
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--gold-primary)' }}>
                  50,000+
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Bespoke Boxes Shipped</div>
              </div>
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--bg-dark)' }}>
                  100%
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Food-Grade & Recyclable</div>
              </div>
            </div>
          </div>

          {/* Right Visual Image Cards */}
          <div style={{ gridColumn: 'span 12' }} className="hero-right">
            <div style={{ position: 'relative' }}>
              
              {/* Primary Image: Wedding Box */}
              <div
                style={{
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-dark)',
                  border: '2px solid var(--border-gold)',
                  position: 'relative',
                  backgroundColor: '#111318',
                }}
              >
                <img
                  src="/images/wedding_box_luxury.png"
                  alt="Royal Velvet Wedding Favor & Sweet Box"
                  style={{ width: '100%', height: 'auto', display: 'block', transform: 'scale(1.02)' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(180deg, transparent 0%, rgba(17, 19, 24, 0.9) 100%)',
                    padding: '1.5rem',
                    color: '#FFF',
                  }}
                >
                  <div style={{ fontSize: '0.8rem', color: 'var(--gold-primary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Signature Velvet Edition
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 600 }}>
                    Imperial Gold Foil Wedding Chest
                  </div>
                </div>
              </div>

              {/* Floating Overlay Card: Sweets Box */}
              <div
                className="glass-card"
                style={{
                  position: 'absolute',
                  bottom: '-25px',
                  left: '-30px',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  boxShadow: 'var(--shadow-gold)',
                  maxWidth: '300px',
                  zIndex: 3,
                }}
              >
                <img
                  src="/images/sweets_box_mithai.png"
                  alt="Sweets & Mithai Box"
                  style={{ width: '64px', height: '64px', borderRadius: '10px', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--gold-hover)', fontWeight: 700, textTransform: 'uppercase' }}>
                    Mithai Packaging
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--bg-dark)' }}>
                    9-Grid Mandala Partition Box
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Food Safe Certified</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        @media (min-width: 992px) {
          .hero-left {
            grid-column: span 7 !important;
          }
          .hero-right {
            grid-column: span 5 !important;
          }
        }
      `}</style>
    </section>
  );
}
