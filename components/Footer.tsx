'use client';

import React from 'react';
import { Sparkles, PhoneCall, Mail, MapPin, Send, Heart } from 'lucide-react';

interface FooterProps {
  onOpenQuoteModal: () => void;
  onOpenSampleModal: () => void;
}

export default function Footer({ onOpenQuoteModal, onOpenSampleModal }: FooterProps) {
  return (
    <footer style={{ backgroundColor: 'var(--bg-dark)', color: '#FFF', borderTop: '2px solid var(--border-gold)', paddingTop: '5rem', paddingBottom: '2.5rem' }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          
          {/* Brand Col */}
          <div style={{ gridColumn: 'span 12' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'rgba(212, 175, 55, 0.15)', border: '1px solid var(--gold-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={22} color="#D4AF37" />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 700, color: '#FFF' }}>
                AuraPack<span style={{ color: 'var(--gold-primary)' }}>.</span>
              </span>
            </div>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.8rem' }}>
              Bespoke luxury packaging studio specializing in handcrafted wedding favor boxes, food-grade sweets & mithai boxes, and custom rigid trunks.
            </p>
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <button onClick={onOpenQuoteModal} className="btn-gold" style={{ fontSize: '0.85rem', padding: '0.6rem 1.2rem' }}>
                Get Custom Quote
              </button>
              <button onClick={onOpenSampleModal} className="btn-outline-gold" style={{ color: '#FFF', fontSize: '0.85rem', padding: '0.6rem 1.2rem' }}>
                Sample Kit
              </button>
            </div>
          </div>

          {/* Catalog Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--gold-primary)', marginBottom: '1.2rem' }}>
              Packaging Lines
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.75)' }}>
              <li><a href="#collections" style={linkStyle}>Royal Wedding Favor Chests</a></li>
              <li><a href="#collections" style={linkStyle}>Mithai & Sweets 9-Grid Boxes</a></li>
              <li><a href="#collections" style={linkStyle}>Dry Fruit & Chocolate Drawers</a></li>
              <li><a href="#collections" style={linkStyle}>Rigid Magnetic Closure Boxes</a></li>
              <li><a href="#collections" style={linkStyle}>Festive Corporate Hampers</a></li>
            </ul>
          </div>

          {/* Custom Services */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--gold-primary)', marginBottom: '1.2rem' }}>
              Bespoke Services
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.75)' }}>
              <li><a href="#configurator" style={linkStyle}>Interactive Box Calculator</a></li>
              <li><a href="#visualizer" style={linkStyle}>Finish & Foil Visualizer</a></li>
              <li><a href="#gallery" style={linkStyle}>Real Wedding Gallery</a></li>
              <li><a href="#faq" style={linkStyle}>Food-Grade Certification</a></li>
              <li><a href="#faq" style={linkStyle}>International Express Shipping</a></li>
            </ul>
          </div>

          {/* Contact & Studio */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--gold-primary)', marginBottom: '1.2rem' }}>
              Studio Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                <PhoneCall size={16} color="var(--gold-primary)" />
                +91 (022) 8899-7766 / WhatsApp Available
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                <Mail size={16} color="var(--gold-primary)" />
                concierge@aurapackluxury.com
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem' }}>
                <MapPin size={16} color="var(--gold-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                AuraPack Design Studio, Royal Industrial Estate, Lower Parel, Mumbai 400013
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.5)' }}>
          <div>
            © 2026 AuraPack Luxury Packaging Studio. All Rights Reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>FSSAI Certified</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

const linkStyle: React.CSSProperties = {
  color: 'rgba(255, 255, 255, 0.75)',
  textDecoration: 'none',
  transition: 'color 0.2s ease',
};
