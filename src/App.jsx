import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AppFrameSection from './components/AppFrameSection';
import StatementSection from './components/StatementSection';
import FeaturesSection from './components/FeaturesSection';
import ArchitectureSection from './components/ArchitectureSection';
import BeneficiariesSection from './components/BeneficiariesSection';
import FaqSection from './components/FaqSection';
import CreatorsSection from './components/CreatorsSection';
import FooterSection from './components/FooterSection';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <HeroSection />
        <AppFrameSection />
        <StatementSection />
        <FeaturesSection />
        <ArchitectureSection />
        <BeneficiariesSection />
        <FaqSection />
        <CreatorsSection />
      </main>
      <FooterSection />
    </>
  );
}

