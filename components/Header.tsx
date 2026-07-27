'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, ShoppingBag, Menu, X, PhoneCall, PackageCheck } from 'lucide-react';

interface HeaderProps {
  onOpenQuoteModal: () => void;
  onOpenSampleModal: () => void;
}

export default function Header({ onOpenQuoteModal, onOpenSampleModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? 'rgba(253, 251, 247, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-gold)' : '1px solid transparent',
        boxShadow: scrolled ? 'var(--shadow-subtle)' : 'none',
        padding: scrolled ? '0.8rem 0' : '1.2rem 0',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #111318 0%, #1C1F26 100%)',
              border: '1px solid var(--gold-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(212, 175, 55, 0.2)',
            }}
          >
            <Sparkles size={22} color="#D4AF37" />
          </div>
          <div>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--bg-dark)',
                letterSpacing: '0.02em',
                display: 'block',
                lineHeight: 1,
              }}
            >
              AuraPack<span style={{ color: 'var(--gold-primary)' }}>.</span>
            </span>
            <span
              style={{
                fontSize: '0.65rem',
                textTransform: 'uppercase',
                letterSpacing: '0.25em',
                color: 'var(--text-muted)',
                fontWeight: 600,
              }}
            >
              Luxury Packaging
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '2.2rem',
          }}
          className="desktop-nav"
        >
          <a href="#collections" style={navLinkStyle}>Collections</a>
          <a href="#configurator" style={navLinkStyle}>Box Configurator</a>
          <a href="#visualizer" style={navLinkStyle}>Finish Visualizer</a>
          <a href="#gallery" style={navLinkStyle}>Portfolio</a>
          <a href="#testimonials" style={navLinkStyle}>Reviews</a>
          <a href="#faq" style={navLinkStyle}>FAQ</a>
        </nav>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <button
            onClick={onOpenSampleModal}
            className="btn-outline-gold"
            style={{ padding: '0.6rem 1.2rem', fontSize: '0.88rem' }}
          >
            <PackageCheck size={16} color="var(--gold-primary)" />
            Order Sample Kit
          </button>
          
          <button
            onClick={onOpenQuoteModal}
            className="btn-gold"
            style={{ padding: '0.6rem 1.3rem', fontSize: '0.88rem' }}
          >
            Request Quote
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-main)',
              padding: '0.4rem',
            }}
            className="mobile-toggle"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            backgroundColor: 'var(--bg-primary)',
            borderBottom: '1px solid var(--border-gold)',
            padding: '1.5rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.2rem',
          }}
        >
          <a href="#collections" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>Collections</a>
          <a href="#configurator" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>Box Configurator</a>
          <a href="#visualizer" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>Finish Visualizer</a>
          <a href="#gallery" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>Portfolio</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>Reviews</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} style={mobileNavLinkStyle}>FAQ</a>
        </div>
      )}

      <style jsx>{`
        @media (min-width: 992px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
        @media (max-width: 991px) {
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}

const navLinkStyle: React.CSSProperties = {
  textDecoration: 'none',
  color: 'var(--text-main)',
  fontWeight: 500,
  fontSize: '0.92rem',
  transition: 'color 0.2s ease',
  letterSpacing: '0.02em',
};

const mobileNavLinkStyle: React.CSSProperties = {
  textDecoration: 'none',
  color: 'var(--text-main)',
  fontWeight: 600,
  fontSize: '1.1rem',
};
