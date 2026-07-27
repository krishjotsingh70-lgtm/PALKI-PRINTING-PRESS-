'use client';

import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import CategoryShowcase from '../components/CategoryShowcase';
import BoxConfigurator from '../components/BoxConfigurator';
import Visualizer from '../components/Visualizer';
import ProductCatalog from '../components/ProductCatalog';
import ProductModal from '../components/ProductModal';
import QuoteModal from '../components/QuoteModal';
import SampleModal from '../components/SampleModal';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';
import { PRODUCTS, REVIEWS } from '../lib/products';
import { Product, CustomQuoteConfig } from '../lib/types';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState<boolean>(false);
  const [quotePresetProduct, setQuotePresetProduct] = useState<Product | null>(null);
  const [quotePresetConfig, setQuotePresetConfig] = useState<CustomQuoteConfig | null>(null);

  const [isSampleModalOpen, setIsSampleModalOpen] = useState<boolean>(false);
  const [samplePresetProduct, setSamplePresetProduct] = useState<Product | null>(null);

  // Scroll smooth helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenQuoteModal = (product?: Product) => {
    setQuotePresetProduct(product || null);
    setIsQuoteModalOpen(true);
  };

  const handleOpenSampleModal = (product?: Product) => {
    setSamplePresetProduct(product || null);
    setIsSampleModalOpen(true);
  };

  const handleConfiguratorSubmit = (config: CustomQuoteConfig) => {
    setQuotePresetConfig(config);
    setIsQuoteModalOpen(true);
  };

  return (
    <main style={{ minHeight: '100vh' }}>
      <Header
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        onOpenSampleModal={() => handleOpenSampleModal()}
      />

      <Hero
        onExploreClick={() => scrollToSection('collections')}
        onConfiguratorClick={() => scrollToSection('configurator')}
      />

      <CategoryShowcase
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          scrollToSection('catalog');
        }}
      />

      <BoxConfigurator
        onSubmitConfig={handleConfiguratorSubmit}
      />

      <Visualizer />

      <ProductCatalog
        products={PRODUCTS}
        selectedCategory={selectedCategory}
        onCategoryChange={(cat) => setSelectedCategory(cat)}
        onSelectProduct={(product) => setActiveModalProduct(product)}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      <Gallery />

      <Testimonials reviews={REVIEWS} />

      <FaqSection />

      <Footer
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        onOpenSampleModal={() => handleOpenSampleModal()}
      />

      {/* Modals */}
      <ProductModal
        product={activeModalProduct}
        onClose={() => setActiveModalProduct(null)}
        onOpenQuoteModal={handleOpenQuoteModal}
        onOpenSampleModal={handleOpenSampleModal}
      />

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => {
          setIsQuoteModalOpen(false);
          setQuotePresetProduct(null);
          setQuotePresetConfig(null);
        }}
        presetProduct={quotePresetProduct}
        presetConfig={quotePresetConfig}
      />

      <SampleModal
        isOpen={isSampleModalOpen}
        onClose={() => {
          setIsSampleModalOpen(false);
          setSamplePresetProduct(null);
        }}
        presetProduct={samplePresetProduct}
      />
    </main>
  );
}
