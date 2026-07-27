'use client';

import React, { useState } from 'react';
import { Eye, Layers, Sparkles, CheckCircle2, RotateCw } from 'lucide-react';

export default function Visualizer() {
  const [selectedFinish, setSelectedFinish] = useState<'gold' | 'rosegold' | 'silver'>('gold');
  const [selectedTexture, setSelectedTexture] = useState<'velvet' | 'emerald' | 'cream'>('velvet');
  const [gridOverlay, setGridOverlay] = useState<boolean>(true);

  const finishColors = {
    gold: { name: '24K Champagne Gold', gradient: 'linear-gradient(135deg, #FFE885 0%, #D4AF37 50%, #8A6D15 100%)', text: '#D4AF37' },
    rosegold: { name: 'Royal Rose Gold', gradient: 'linear-gradient(135deg, #F8C3B9 0%, #B76E79 50%, #7E3E47 100%)', text: '#B76E79' },
    silver: { name: 'Metallic Platinum Silver', gradient: 'linear-gradient(135deg, #FFFFFF 0%, #C0C0C0 50%, #707070 100%)', text: '#E0E0E0' }
  };

  const textures = {
    velvet: { name: 'Royal Maroon Velvet', bg: '#4A0E17', labelColor: '#F7EFD2' },
    emerald: { name: 'Imperial Emerald Green', bg: '#0C382E', labelColor: '#E2F7ED' },
    cream: { name: 'Ivory Pearl Silk', bg: '#F6F0E4', labelColor: '#33302A' }
  };

  return (
    <section id="visualizer" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem auto' }}>
          <span className="badge-gold">Interactive Previewer</span>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: 700,
              color: 'var(--bg-dark)',
              marginTop: '0.8rem',
              marginBottom: '1rem',
            }}
          >
            Virtual Finish & Embossing Visualizer
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Experiment with metallic foils, velvet textures, and sweet partition layouts before placing your order.
          </p>
        </div>

        {/* Visualizer Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2.5rem', alignItems: 'center' }}>
          
          {/* Controls Panel (Left 5 Cols) */}
          <div style={{ gridColumn: 'span 12' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Foil Select */}
              <div>
                <label style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--bg-dark)', display: 'block', marginBottom: '0.8rem' }}>
                  Foil Stamping Accent Color
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {(['gold', 'rosegold', 'silver'] as const).map((key) => (
                    <div
                      key={key}
                      onClick={() => setSelectedFinish(key)}
                      style={{
                        padding: '0.85rem 1.2rem',
                        borderRadius: 'var(--radius-sm)',
                        border: selectedFinish === key ? '2px solid var(--gold-primary)' : '1px solid var(--border-light)',
                        backgroundColor: selectedFinish === key ? 'var(--gold-light)' : 'var(--bg-secondary)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontWeight: 600,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: finishColors[key].gradient, border: '1px solid rgba(0,0,0,0.2)' }} />
                        {finishColors[key].name}
                      </div>
                      {selectedFinish === key && <CheckCircle2 size={18} color="var(--gold-primary)" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Texture Select */}
              <div>
                <label style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--bg-dark)', display: 'block', marginBottom: '0.8rem' }}>
                  Box Exterior Texture & Shade
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {(['velvet', 'emerald', 'cream'] as const).map((key) => (
                    <div
                      key={key}
                      onClick={() => setSelectedTexture(key)}
                      style={{
                        padding: '0.85rem 1.2rem',
                        borderRadius: 'var(--radius-sm)',
                        border: selectedTexture === key ? '2px solid var(--gold-primary)' : '1px solid var(--border-light)',
                        backgroundColor: selectedTexture === key ? 'var(--gold-light)' : 'var(--bg-secondary)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontWeight: 600,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        <div style={{ width: '22px', height: '22px', borderRadius: '4px', backgroundColor: textures[key].bg, border: '1px solid rgba(0,0,0,0.2)' }} />
                        {textures[key].name}
                      </div>
                      {selectedTexture === key && <CheckCircle2 size={18} color="var(--gold-primary)" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Partition Toggle */}
              <div>
                <label style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--bg-dark)', display: 'block', marginBottom: '0.8rem' }}>
                  Interior Sweet Partition Grid
                </label>
                <button
                  onClick={() => setGridOverlay(!gridOverlay)}
                  className="btn-outline-gold"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <Layers size={18} />
                  {gridOverlay ? 'Hide 9-Grid Mithai Partition' : 'Show 9-Grid Mithai Partition'}
                </button>
              </div>

            </div>
          </div>

          {/* Interactive Rendering Canvas (Right 7 Cols) */}
          <div style={{ gridColumn: 'span 12' }}>
            <div
              style={{
                backgroundColor: '#111318',
                borderRadius: 'var(--radius-lg)',
                padding: '3rem 2rem',
                border: '2px solid var(--border-gold)',
                boxShadow: 'var(--shadow-dark)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                minHeight: '450px',
              }}
            >
              {/* Virtual Box Container */}
              <div
                style={{
                  width: '320px',
                  height: '320px',
                  borderRadius: '16px',
                  backgroundColor: textures[selectedTexture].bg,
                  boxShadow: '0 25px 50px rgba(0,0,0,0.6), inset 0 0 20px rgba(0,0,0,0.4)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  transition: 'all 0.4s ease',
                }}
              >
                {/* Gold Foil Logo/Filigree Embossing Simulation */}
                <div style={{ textAlign: 'center', zIndex: 2 }}>
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      margin: '0 auto 1rem auto',
                      borderRadius: '50%',
                      background: finishColors[selectedFinish].gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                    }}
                  >
                    <Sparkles size={32} color="#111318" />
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.6rem',
                      fontWeight: 700,
                      background: finishColors[selectedFinish].gradient,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    ROYAL WEDDING
                  </div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: textures[selectedTexture].labelColor,
                      letterSpacing: '0.2em',
                      marginTop: '0.2rem',
                    }}
                  >
                    ARTISANAL SWEETS
                  </div>
                </div>

                {/* Optional Grid Overlay */}
                {gridOverlay && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: '1.2rem',
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr',
                      gridTemplateRows: '1fr 1fr 1fr',
                      gap: '4px',
                      pointerEvents: 'none',
                      borderRadius: '8px',
                      border: '1px solid rgba(212, 175, 55, 0.4)',
                    }}
                  >
                    {[...Array(9)].map((_, i) => (
                      <div
                        key={i}
                        style={{
                          border: '1px dashed rgba(212, 175, 55, 0.3)',
                          backgroundColor: 'rgba(212, 175, 55, 0.05)',
                          borderRadius: '4px',
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Status Label */}
              <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontSize: '0.9rem', fontWeight: 600 }}>
                <Eye size={16} />
                Live Digital Proof Simulation ({finishColors[selectedFinish].name} on {textures[selectedTexture].name})
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
