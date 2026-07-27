'use client';

import React, { useState } from 'react';
import { Product } from '../lib/types';
import { X, PackageCheck, Check, Truck, Sparkles } from 'lucide-react';

interface SampleModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetProduct?: Product | null;
}

export default function SampleModal({ isOpen, onClose, presetProduct }: SampleModalProps) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');
  const [ordered, setOrdered] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrdered(true);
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
          maxWidth: '580px',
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

        {ordered ? (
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
              <Truck size={38} color="var(--gold-primary)" />
            </div>

            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--bg-dark)', marginBottom: '0.8rem' }}>
              Sample Kit Express Dispatched!
            </h3>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2rem' }}>
              Thank you, <strong>{name}</strong>! Your sample kit containing velvet finish swatches, 24K gold foil stamp cards, and sample partition trays has been scheduled for priority courier dispatch.
            </p>

            <button onClick={() => { setOrdered(false); onClose(); }} className="btn-gold">
              Continue Browsing
            </button>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: '1.8rem' }}>
              <span className="badge-gold">
                <Sparkles size={14} style={{ display: 'inline', marginRight: '4px' }} />
                Touch & Feel Premium Quality
              </span>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 700, color: 'var(--bg-dark)', marginTop: '0.5rem' }}>
                Order Sample Box Kit
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                Includes physical sample box, velvet material swatches, foil color cards, and sweet partitions.
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              
              <div>
                <label style={labelStyle}>Recipient Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikramaditya Mehta"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Delivery Shipping Address *</label>
                <input
                  type="text"
                  required
                  placeholder="Suite / House No, Street Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={labelStyle}>City *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mumbai / Delhi"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Pin / Zip Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="400001"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Contact Mobile Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-gold)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Express Sample Kit & Courier</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--gold-primary)' }}>FREE (Refundable on Bulk Order)</span>
              </div>

              <button type="submit" className="btn-gold" style={{ justifyContent: 'center', padding: '1rem', fontSize: '1rem', marginTop: '0.5rem' }}>
                <PackageCheck size={18} />
                Confirm Express Sample Order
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
