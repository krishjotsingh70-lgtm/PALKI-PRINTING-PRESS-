'use client';

import React, { useState } from 'react';
import { Product, CustomQuoteConfig } from '../lib/types';
import { X, Send, CheckCircle, Sparkles } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetProduct?: Product | null;
  presetConfig?: CustomQuoteConfig | null;
}

export default function QuoteModal({
  isOpen,
  onClose,
  presetProduct,
  presetConfig,
}: QuoteModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [estimatedQuantity, setEstimatedQuantity] = useState(presetConfig?.quantity || presetProduct?.moq || 250);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(17, 19, 24, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 110,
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
          maxWidth: '620px',
          width: '100%',
          border: '1px solid var(--border-gold)',
          boxShadow: 'var(--shadow-dark)',
          position: 'relative',
          padding: '2.5rem',
        }}
        onClick={(e) => e.stopPropagation()}
      >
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
          }}
        >
          <X size={20} color="var(--text-main)" />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                backgroundColor: 'rgba(212, 175, 55, 0.15)',
                border: '2px solid var(--gold-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem auto',
              }}
            >
              <CheckCircle size={40} color="var(--gold-primary)" />
            </div>

            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--bg-dark)', marginBottom: '0.8rem' }}>
              Quotation Request Received!
            </h3>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2rem' }}>
              Thank you, <strong>{name}</strong>! Our packaging design master has received your custom inquiry for {estimatedQuantity} units. We will email you a formal PDF quote with 3D digital renderings within 4 hours.
            </p>

            <button onClick={() => { setSubmitted(false); onClose(); }} className="btn-gold">
              Back to Catalog
            </button>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: '1.8rem' }}>
              <span className="badge-gold">
                <Sparkles size={14} style={{ display: 'inline', marginRight: '4px' }} />
                Instant Quotation & Proof Request
              </span>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 700, color: 'var(--bg-dark)', marginTop: '0.5rem' }}>
                Request Custom Bulk Quotation
              </h3>
              {presetProduct && (
                <div style={{ fontSize: '0.9rem', color: 'var(--gold-hover)', fontWeight: 600, marginTop: '0.2rem' }}>
                  Inquiring for: {presetProduct.name}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={labelStyle}>Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Radhika Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="radhika@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={labelStyle}>Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Target Event Date</label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Target Box Quantity</label>
                <input
                  type="number"
                  min="50"
                  value={estimatedQuantity}
                  onChange={(e) => setEstimatedQuantity(Number(e.target.value))}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Custom Branding & Packaging Notes</label>
                <textarea
                  rows={3}
                  placeholder="Specify custom box size, foil monogram, sweet partition requirements, or logo details..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn-gold" style={{ justifyContent: 'center', padding: '1rem', fontSize: '1rem', marginTop: '0.8rem' }}>
                <Send size={18} />
                Submit Quote Request
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  fontWeight: 700,
  color: 'var(--bg-dark)',
  display: 'block',
  marginBottom: '0.3rem',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.7rem 0.9rem',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--border-light)',
  backgroundColor: 'var(--bg-secondary)',
  fontSize: '0.92rem',
  outline: 'none',
};
