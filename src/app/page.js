'use client';

import { useState, useMemo } from 'react';
import BackgroundGlow from './BackgroundGlow';
import BrowserBar from './BrowserBar';
import Container from './Container';
import FeaturesSection from './FeaturesSection';
import FinalCTASection from './FinalCTASection';
import FooterSection from './FooterSection';
import HeroSection from './HeroSection';
import Navbar from './Navbar';
import PricingSection from './PricingSection';
import TabbedShowcase from './TabbedShowcase';
import TestimonialSection from './TestimonialSection';

export default function Home() {
  const [theme, setTheme] = useState('dark');
  const isDark = theme === 'dark';

  const pageClasses = useMemo(
    () =>
      `relative flex min-h-screen w-full justify-center overflow-hidden transition-colors duration-500 ${
        isDark ? 'bg-[#07010F] text-white' : 'bg-[#F8F5FF] text-[#1C0F2F]'
      }`,
    [isDark],
  );

  return (
    <div className={pageClasses} data-theme={theme}>
      <BackgroundGlow theme={theme} />
      <div className="relative z-10 flex min-h-screen w-full flex-col items-center">
        <Container>
          <Navbar theme={theme} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
          <HeroSection theme={theme} />
          <TabbedShowcase theme={theme} />
          <BrowserBar theme={theme} />
          <FeaturesSection theme={theme} />
          <TestimonialSection theme={theme} />
          <PricingSection theme={theme} />
          <FinalCTASection theme={theme} />
          <FooterSection theme={theme} />
        </Container>
      </div>
    </div>
  );
}
