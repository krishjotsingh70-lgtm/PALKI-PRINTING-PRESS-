'use client';

import React from 'react';
import { Camera, Sparkles, Award } from 'lucide-react';

export default function Gallery() {
  const galleryItems = [
    {
      title: 'Udaipur Royal Palace Wedding Box',
      category: 'Destination Wedding',
      image: '/images/wedding_box_luxury.png',
      details: 'Velvet trunk with 24K gold foil monogram and matching invitation card folder.'
    },
    {
      title: 'Artisanal Mithai & Kaju Katli Chest',
      category: 'Mithai & Sweets',
      image: '/images/sweets_box_mithai.png',
      details: '16-compartment peacock laser-cut lid box with greaseproof parchment dividers.'
    },
    {
      title: 'Emerald Luxury Gift & Jewel Box',
      category: 'Rigid Keepsake',
      image: '/images/wedding_box_luxury.png',
      details: 'Deep emerald magnetic rigid box with satin ribbon pull tab.'
    },
    {
      title: 'Festive Gourmet Hamper Box',
      category: 'Corporate Gifting',
      image: '/images/sweets_box_mithai.png',
      details: 'Dual-tiered luxury hamper box with brand logo debossing.'
    }
  ];

  return (
    <section id="gallery" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-gold">Craftsmanship Portfolio</span>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: 700,
              color: 'var(--bg-dark)',
              marginTop: '0.8rem',
              marginBottom: '1rem',
            }}
          >
            Real Celebration & Event Spotlight
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Browse recent real-world projects handcrafted for royal weddings, premier sweet boutiques, and corporate galas.
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
          }}
        >
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              style={{
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                backgroundColor: '#111318',
                border: '1px solid var(--border-gold)',
                boxShadow: 'var(--shadow-subtle)',
                position: 'relative',
              }}
              className="gallery-item"
            >
              <div style={{ height: '280px', overflow: 'hidden' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  className="gallery-img"
                />
              </div>

              <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-primary)', borderTop: '1px solid var(--border-gold)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {item.category}
                </span>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--bg-dark)', marginTop: '0.3rem', marginBottom: '0.4rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {item.details}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style jsx>{`
        .gallery-item:hover .gallery-img {
          transform: scale(1.08);
        }
      `}</style>
    </section>
  );
}
