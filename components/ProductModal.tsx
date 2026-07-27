'use client';

import React from 'react';
import { Product } from '../lib/types';
import { X, Check, Star, ShieldCheck, Box, PackageCheck, Send } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenQuoteModal: (product?: Product) => void;
  onOpenSampleModal: (product?: Product) => void;
}

export default function ProductModal({
  product,
  onClose,
  onOpenQuoteModal,
  onOpenSampleModal,
}: ProductModalProps) {
  if (!product) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(17, 19, 24, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderRadius: 'var(--radius-lg)',
          maxWidth: '850px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          border: '1px solid var(--border-gold)',
          boxShadow: 'var(--shadow-dark)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.2rem',
            right: '1.2rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-light)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
          }}
        >
          <X size={20} color="var(--text-main)" />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '0' }}>
          
          {/* Product Image Side (5 Cols) */}
          <div style={{ gridColumn: 'span 12', backgroundColor: '#111318', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', borderRadius: 'var(--radius-md)', objectFit: 'cover', border: '1px solid var(--border-gold)' }}
            />
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <span className="badge-gold">{product.tag || 'Handcrafted Luxury'}</span>
              <div style={{ marginTop: '0.8rem', color: '#FFF', fontSize: '0.85rem' }}>
                Standard Dimensions: <strong>{product.dimensions}</strong>
              </div>
            </div>
          </div>

          {/* Product Details Side (7 Cols) */}
          <div style={{ gridColumn: 'span 12', padding: '2.5rem' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#D4AF37', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              <Star size={16} fill="#D4AF37" color="#D4AF37" />
              {product.rating} / 5.0 ({product.reviewCount} Verified Reviews)
            </div>

            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 700, color: 'var(--bg-dark)', marginBottom: '0.8rem' }}>
              {product.name}
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {product.description}
            </p>

            {/* Price & MOQ Banner */}
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-gold)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.8rem' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Estimated Wholesale Price</span>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold-primary)' }}>
                  ${product.pricePerUnit.toFixed(2)} <span style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>/ unit</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Minimum Order Quantity</span>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--bg-dark)' }}>
                  {product.moq} Units
                </div>
              </div>
            </div>

            {/* Craftsmanship Features List */}
            <div style={{ marginBottom: '1.8rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--bg-dark)', marginBottom: '0.8rem' }}>
                Key Craftsmanship Highlights:
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                {product.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-main)' }}>
                    <Check size={16} color="var(--gold-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Finishes & Inserts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', marginBottom: '2rem', fontSize: '0.85rem' }}>
              <div>
                <span style={{ fontWeight: 700, color: 'var(--bg-dark)', display: 'block', marginBottom: '0.3rem' }}>Available Foils & Finishes:</span>
                <div style={{ color: 'var(--text-muted)' }}>{product.finishOptions.join(', ')}</div>
              </div>
              <div>
                <span style={{ fontWeight: 700, color: 'var(--bg-dark)', display: 'block', marginBottom: '0.3rem' }}>Partition & Insert Types:</span>
                <div style={{ color: 'var(--text-muted)' }}>{product.insertTypes.join(', ')}</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={() => {
                  onClose();
                  onOpenSampleModal(product);
                }}
                className="btn-outline-gold"
                style={{ flex: 1, justifyContent: 'center' }}
              >
                <PackageCheck size={18} />
                Order Sample
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenQuoteModal(product);
                }}
                className="btn-gold"
                style={{ flex: 1.2, justifyContent: 'center' }}
              >
                <Send size={18} />
                Request Custom Quote
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
