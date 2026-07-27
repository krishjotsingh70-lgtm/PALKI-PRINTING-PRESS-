'use client';

import React from 'react';
import { Heart, Sparkles, Box, Gift, ChevronRight } from 'lucide-react';

interface CategoryShowcaseProps {
  onSelectCategory: (cat: string) => void;
}

export default function CategoryShowcase({ onSelectCategory }: CategoryShowcaseProps) {
  const categories = [
    {
      id: 'wedding',
      title: 'Wedding & Favor Chests',
      subtitle: 'Royal Velvet & Monogrammed Rigids',
      count: '35+ Designs',
      desc: 'Handcrafted chests designed for wedding invitations, dry fruits, sweets, and return favors.',
      icon: Heart,
      bgGradient: 'linear-gradient(135deg, #1C1F26 0%, #2A1E24 100%)',
      badge: 'Most Popular',
      image: '/images/wedding_box_luxury.png'
    },
    {
      id: 'sweets',
      title: 'Sweets & Mithai Boxes',
      subtitle: 'Partitioned & Greaseproof Certified',
      count: '42+ Designs',
      desc: 'Precision laser-cut lids, 4/9/16 cavity trays, and aroma-sealed dividers for mithai and chocolates.',
      icon: Sparkles,
      bgGradient: 'linear-gradient(135deg, #1C1F26 0%, #25241C 100%)',
      badge: 'Food Grade',
      image: '/images/sweets_box_mithai.png'
    },
    {
      id: 'rigid',
      title: 'Rigid Magnetic Boxes',
      subtitle: 'Heavy-Duty 1400 GSM Board',
      count: '28+ Designs',
      desc: 'Seamless hidden neodymium magnetic flaps, soft-touch matte lamination, and gold ribbon pulls.',
      icon: Box,
      bgGradient: 'linear-gradient(135deg, #1C1F26 0%, #1C2622 100%)',
      badge: 'Heavy Duty',
      image: '/images/wedding_box_luxury.png'
    },
    {
      id: 'corporate',
      title: 'Corporate & Festive Hampers',
      subtitle: 'Custom Logo Embossing',
      count: '20+ Designs',
      desc: 'Bespoke corporate gifting hampers engineered to carry luxury dry fruits, wine, and gourmet treats.',
      icon: Gift,
      bgGradient: 'linear-gradient(135deg, #1C1F26 0%, #201C26 100%)',
      badge: 'Custom Branding',
      image: '/images/sweets_box_mithai.png'
    }
  ];

  return (
    <section id="collections" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem auto' }}>
          <span className="badge-gold">Tailored Packaging Categories</span>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: 700,
              color: 'var(--bg-dark)',
              marginTop: '0.8rem',
              marginBottom: '1rem',
            }}
          >
            Curated Collections for Every Special Occasion
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Explore our specialized packaging lines designed to elevate your brand or grand family celebration with artisanal elegance.
          </p>
        </div>

        {/* Categories Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
          }}
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                style={{
                  background: cat.bgGradient,
                  borderRadius: 'var(--radius-lg)',
                  padding: '2rem',
                  color: '#FFF',
                  border: '1px solid rgba(212, 175, 55, 0.25)',
                  boxShadow: 'var(--shadow-subtle)',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                className="category-card"
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(212, 175, 55, 0.15)',
                        border: '1px solid var(--gold-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={24} color="#D4AF37" />
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 600, border: '1px solid var(--gold-primary)', padding: '0.2rem 0.6rem', borderRadius: '12px' }}>
                      {cat.badge}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                    {cat.title}
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: 'var(--gold-light)', marginBottom: '1rem' }}>
                    {cat.subtitle} • <strong>{cat.count}</strong>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.6, marginBottom: '2rem' }}>
                    {cat.desc}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--gold-primary)', fontWeight: 600 }}>
                  Browse Collection
                  <ChevronRight size={18} />
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <style jsx>{`
        .category-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 35px rgba(212, 175, 55, 0.25);
          border-color: var(--gold-primary) !important;
        }
      `}</style>
    </section>
  );
}
