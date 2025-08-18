import React, { useState } from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import VideoSection from './VideoSection';
import PricingSection from './PricingSection';
import Footer from './Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <VideoSection />
      <PricingSection />
      <Footer />
    </div>
  );
};

export default LandingPage;