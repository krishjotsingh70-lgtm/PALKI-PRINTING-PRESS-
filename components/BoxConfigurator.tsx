'use client';

import React, { useState } from 'react';
import { Calculator, Sparkles, Check, Info, FileText, Send, ArrowRight } from 'lucide-react';
import { CustomQuoteConfig } from '../lib/types';

interface BoxConfiguratorProps {
  onSubmitConfig: (config: CustomQuoteConfig) => void;
}

export default function BoxConfigurator({ onSubmitConfig }: BoxConfiguratorProps) {
  const [boxStyle, setBoxStyle] = useState('magnetic');
  const [length, setLength] = useState(10);
  const [width, setWidth] = useState(10);
  const [height, setHeight] = useState(3);
  const [materialFinish, setMaterialFinish] = useState('velvet');
  const [foilType, setFoilType] = useState('gold');
  const [insertType, setInsertType] = useState('mithai9');
  const [quantity, setQuantity] = useState(250);
  const [customLogo, setCustomLogo] = useState(true);
  const [notes, setNotes] = useState('');

  // Pricing calculation algorithm
  const baseArea = length * width;
  const volume = baseArea * height;

  let basePrice = 2.0 + (volume * 0.012);

  if (materialFinish === 'velvet') basePrice += 1.20;
  if (materialFinish === 'leatherette') basePrice += 1.80;
  if (materialFinish === 'matte') basePrice += 0.50;

  if (foilType === 'gold' || foilType === 'rosegold') basePrice += 0.60;
  if (insertType === 'mithai9') basePrice += 0.80;
  if (insertType === 'mithai16') basePrice += 1.10;
  if (insertType === 'foam') basePrice += 0.90;

  // Quantity tier discounts
  let discountMultiplier = 1.0;
  if (quantity >= 500) discountMultiplier = 0.88;
  if (quantity >= 1000) discountMultiplier = 0.78;
  if (quantity >= 2500) discountMultiplier = 0.68;
  if (quantity >= 5000) discountMultiplier = 0.58;

  const unitPrice = parseFloat((basePrice * discountMultiplier).toFixed(2));
  const totalPrice = Math.round(unitPrice * quantity);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitConfig({
      boxStyle,
      length,
      width,
      height,
      materialFinish,
      foilType,
      insertType,
      quantity,
      customLogo,
      notes,
    });
  };

  return (
    <section id="configurator" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-gold)', borderBottom: '1px solid var(--border-gold)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-gold">Interactive Price Estimator</span>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: 700,
              color: 'var(--bg-dark)',
              marginTop: '0.8rem',
              marginBottom: '1rem',
            }}
          >
            Custom Box Price & Specification Calculator
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Configure your exact box dimensions, finishes, inserts, and order volume to receive real-time estimated pricing and instant proofing options.
          </p>
        </div>

        {/* Configurator Container */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '2.5rem',
            background: 'var(--bg-primary)',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem',
            border: '1px solid var(--border-gold)',
            boxShadow: 'var(--shadow-subtle)',
          }}
        >
          {/* Controls Form (Left 7 Cols) */}
          <div style={{ gridColumn: 'span 12' }} className="config-left">
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* 1. Box Style Selection */}
              <div>
                <label style={labelStyle}>
                  1. Select Box Structure / Style
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.8rem', marginTop: '0.6rem' }}>
                  {[
                    { id: 'magnetic', name: 'Magnetic Flap Rigid' },
                    { id: 'lidbase', name: 'Lid & Base Box' },
                    { id: 'drawer', name: 'Slide Drawer Box' },
                    { id: 'hexagonal', name: 'Trunk / Chest' }
                  ].map((style) => (
                    <div
                      key={style.id}
                      onClick={() => setBoxStyle(style.id)}
                      style={{
                        padding: '0.8rem',
                        borderRadius: 'var(--radius-sm)',
                        border: boxStyle === style.id ? '2px solid var(--gold-primary)' : '1px solid var(--border-light)',
                        backgroundColor: boxStyle === style.id ? 'var(--gold-light)' : 'transparent',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        color: boxStyle === style.id ? 'var(--bg-dark)' : 'var(--text-muted)',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {style.name}
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Custom Dimensions (L x W x H in inches) */}
              <div>
                <label style={labelStyle}>
                  2. Custom Dimensions (Length × Width × Height in Inches)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '0.6rem' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Length (L)</span>
                    <input
                      type="number"
                      min="4"
                      max="24"
                      value={length}
                      onChange={(e) => setLength(Number(e.target.value))}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Width (W)</span>
                    <input
                      type="number"
                      min="4"
                      max="24"
                      value={width}
                      onChange={(e) => setWidth(Number(e.target.value))}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Height (H)</span>
                    <input
                      type="number"
                      min="1.5"
                      max="10"
                      step="0.5"
                      value={height}
                      onChange={(e) => setHeight(Number(e.target.value))}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {/* 3. Outer Material & Finish */}
              <div>
                <label style={labelStyle}>
                  3. Outer Material & Texture
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.8rem', marginTop: '0.6rem' }}>
                  {[
                    { id: 'velvet', name: 'Italian Plush Velvet' },
                    { id: 'matte', name: 'Soft-Touch Matte Paper' },
                    { id: 'textured', name: 'Artisanal Linen Paper' },
                    { id: 'leatherette', name: 'Luxury Leatherette' }
                  ].map((mat) => (
                    <div
                      key={mat.id}
                      onClick={() => setMaterialFinish(mat.id)}
                      style={{
                        padding: '0.8rem',
                        borderRadius: 'var(--radius-sm)',
                        border: materialFinish === mat.id ? '2px solid var(--gold-primary)' : '1px solid var(--border-light)',
                        backgroundColor: materialFinish === mat.id ? 'var(--gold-light)' : 'transparent',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {mat.name}
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Foil Stamping Accent */}
              <div>
                <label style={labelStyle}>
                  4. Stamping & Monogram Foil
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.8rem', marginTop: '0.6rem' }}>
                  {[
                    { id: 'gold', name: '24K Gold Foil' },
                    { id: 'rosegold', name: 'Rose Gold Foil' },
                    { id: 'silver', name: 'Metallic Silver' },
                    { id: 'deboss', name: 'Blind Deboss' }
                  ].map((foil) => (
                    <div
                      key={foil.id}
                      onClick={() => setFoilType(foil.id)}
                      style={{
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        border: foilType === foil.id ? '2px solid var(--gold-primary)' : '1px solid var(--border-light)',
                        backgroundColor: foilType === foil.id ? 'var(--gold-light)' : 'transparent',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                      }}
                    >
                      {foil.name}
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Interior Insert Type */}
              <div>
                <label style={labelStyle}>
                  5. Interior Insert & Tray Layout
                </label>
                <select
                  value={insertType}
                  onChange={(e) => setInsertType(e.target.value)}
                  style={{ ...inputStyle, width: '100%', marginTop: '0.6rem', height: '44px' }}
                >
                  <option value="mithai9">9-Grid Food-Grade Mithai Partition Tray</option>
                  <option value="mithai16">16-Grid Kaju Katli / Sweet Cavity Tray</option>
                  <option value="foam">Custom Die-Cut Velvet Foam Cushion</option>
                  <option value="satin">Padded Satin Lining with Ribbon Slot</option>
                  <option value="empty">Empty Rigid Box (No Partition)</option>
                </select>
              </div>

              {/* 6. Quantity Slider */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={labelStyle}>6. Order Quantity</label>
                  <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--gold-primary)' }}>
                    {quantity.toLocaleString()} Units
                  </span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="5000"
                  step="50"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--gold-primary)', marginTop: '0.8rem', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  <span>MOQ: 100</span>
                  <span>500 (12% off)</span>
                  <span>1,000 (22% off)</span>
                  <span>5,000+ (42% off)</span>
                </div>
              </div>

            </form>
          </div>

          {/* Live Price & Quote Summary (Right 5 Cols) */}
          <div style={{ gridColumn: 'span 12' }} className="config-right">
            <div
              className="glass-dark"
              style={{
                borderRadius: 'var(--radius-md)',
                padding: '2rem',
                color: '#FFF',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.2rem' }}>
                  <Sparkles size={16} />
                  Live Estimated Quote Summary
                </div>

                {/* Main Estimated Cost Big Display */}
                <div style={{ borderBottom: '1px solid rgba(212, 175, 55, 0.2)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.7)' }}>Estimated Unit Price:</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.8rem', fontWeight: 700, color: 'var(--gold-primary)' }}>
                    ${unitPrice.toFixed(2)} <span style={{ fontSize: '1rem', color: '#FFF' }}>/ box</span>
                  </div>
                  <div style={{ fontSize: '0.95rem', color: 'rgba(255, 255, 255, 0.9)', marginTop: '0.3rem' }}>
                    Total Estimated Order ({quantity.toLocaleString()} pcs): <strong style={{ color: 'var(--gold-light)' }}>${totalPrice.toLocaleString()}</strong>
                  </div>
                </div>

                {/* Configuration Breakdown List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.85)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Dimensions:</span>
                    <strong style={{ color: '#FFF' }}>{length}" × {width}" × {height}"</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Outer Material:</span>
                    <strong style={{ color: '#FFF', textTransform: 'capitalize' }}>{materialFinish}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Foil Stamping:</span>
                    <strong style={{ color: '#FFF', textTransform: 'capitalize' }}>{foilType}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Estimated Production:</span>
                    <strong style={{ color: 'var(--gold-primary)' }}>7 - 10 Business Days</strong>
                  </div>
                </div>

                <div style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginTop: '1.5rem', border: '1px dashed var(--gold-primary)', fontSize: '0.8rem', color: 'var(--gold-light)', lineHeight: 1.5 }}>
                  <Info size={14} style={{ display: 'inline', marginRight: '6px' }} />
                  Includes digital 3D proofing, custom plate setup, and food-grade safety certificate.
                </div>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <button
                  onClick={handleSubmit}
                  className="btn-gold"
                  style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1.05rem' }}
                >
                  <Send size={18} />
                  Submit Inquiry for Official Quote
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        @media (min-width: 992px) {
          .config-left { grid-column: span 7 !important; }
          .config-right { grid-column: span 5 !important; }
        }
      `}</style>
    </section>
  );
}

const labelStyle: React.CSSProperties = {
  fontSize: '0.95rem',
  fontWeight: 700,
  color: 'var(--bg-dark)',
  display: 'block',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.65rem 0.8rem',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--border-light)',
  backgroundColor: 'var(--bg-secondary)',
  fontSize: '0.95rem',
  fontWeight: 600,
  outline: 'none',
};
