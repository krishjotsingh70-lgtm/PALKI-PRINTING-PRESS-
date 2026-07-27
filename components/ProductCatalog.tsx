'use client';

import React, { useState } from 'react';
import { Product } from '../lib/types';
import { Star, Eye, ShoppingBag, Sparkles, Filter } from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onSelectProduct: (product: Product) => void;
  onOpenQuoteModal: (product?: Product) => void;
}

export default function ProductCatalog({
  products,
  selectedCategory,
  onCategoryChange,
  onSelectProduct,
  onOpenQuoteModal,
}: ProductCatalogProps) {
  const categories = [
    { id: 'all', label: 'All Collections' },
    { id: 'wedding', label: 'Wedding & Favor Boxes' },
    { id: 'sweets', label: 'Mithai & Sweets Boxes' },
    { id: 'rigid', label: 'Rigid Magnetic Boxes' },
    { id: 'corporate', label: 'Corporate Hampers' },
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  return (
    <section id="catalog" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem auto' }}>
          <span className="badge-gold">Exclusive Showcase</span>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: 700,
              color: 'var(--bg-dark)',
              marginTop: '0.8rem',
              marginBottom: '1rem',
            }}
          >
            Signature Packaging Product Catalog
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Browse through our finest handcrafted wedding chests, partitioned mithai boxes, and rigid magnetic keepsakes.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '3.5rem',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              style={{
                padding: '0.7rem 1.4rem',
                borderRadius: 'var(--radius-full)',
                border: selectedCategory === cat.id ? '1px solid var(--gold-primary)' : '1px solid var(--border-light)',
                backgroundColor: selectedCategory === cat.id ? 'var(--bg-dark)' : 'var(--bg-primary)',
                color: selectedCategory === cat.id ? 'var(--gold-primary)' : 'var(--text-main)',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: selectedCategory === cat.id ? 'var(--shadow-subtle)' : 'none',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2.2rem',
          }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--border-gold)',
                boxShadow: 'var(--shadow-subtle)',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              className="product-card"
            >
              <div>
                {/* Image Container */}
                <div style={{ position: 'relative', height: '240px', backgroundColor: '#111318', overflow: 'hidden' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    className="product-img"
                  />
                  {product.tag && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        backgroundColor: 'var(--bg-dark)',
                        color: 'var(--gold-primary)',
                        border: '1px solid var(--gold-primary)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                      }}
                    >
                      {product.tag}
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#D4AF37', fontSize: '0.85rem', fontWeight: 600 }}>
                      <Star size={15} fill="#D4AF37" color="#D4AF37" />
                      {product.rating} ({product.reviewCount} reviews)
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      MOQ: {product.moq} pcs
                    </span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--bg-dark)', marginBottom: '0.5rem' }}>
                    {product.name}
                  </h3>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1.2rem', height: '2.7em', overflow: 'hidden' }}>
                    {product.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                    {product.materials.map((m, idx) => (
                      <span key={idx} style={{ fontSize: '0.75rem', backgroundColor: 'var(--bg-secondary)', padding: '0.2rem 0.6rem', borderRadius: '4px', color: 'var(--text-main)', fontWeight: 500 }}>
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div style={{ padding: '1.2rem 1.5rem', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Starting from</span>
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--gold-primary)' }}>
                    ${product.pricePerUnit.toFixed(2)} <span style={{ fontSize: '0.8rem', color: 'var(--text-main)' }}>/ pc</span>
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => onSelectProduct(product)}
                    className="btn-outline-gold"
                    style={{ padding: '0.5rem 0.9rem', fontSize: '0.85rem' }}
                    title="View Product Specs"
                  >
                    <Eye size={16} />
                    Specs
                  </button>

                  <button
                    onClick={() => onOpenQuoteModal(product)}
                    className="btn-gold"
                    style={{ padding: '0.5rem 0.9rem', fontSize: '0.85rem' }}
                  >
                    Inquire
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      <style jsx>{`
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
        }
        .product-card:hover .product-img {
          transform: scale(1.06);
        }
      `}</style>
    </section>
  );
}
