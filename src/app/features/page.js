'use client';

import { useMemo, useState } from 'react';
import BackgroundGlow from '../BackgroundGlow';
import Container from '../Container';
import FeatureFAQ from '../FeatureFAQ';
import FeatureHero from '../FeatureHero';
import FeatureHighlightGrid from '../FeatureHighlightGrid';
import FeatureInteractiveShowcase from '../FeatureInteractiveShowcase';
import FeatureUseCases from '../FeatureUseCases';
import FeatureWorkflow from '../FeatureWorkflow';
import FinalCTASection from '../FinalCTASection';
import FooterSection from '../FooterSection';
import Navbar from '../Navbar';

export default function FeaturesPage() {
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
          <div className="flex w-full flex-col gap-28 pb-24">
            <FeatureHero theme={theme} />
            <FeatureHighlightGrid theme={theme} />
            <FeatureInteractiveShowcase theme={theme} />
            <FeatureWorkflow theme={theme} />
            <FeatureUseCases theme={theme} />
            <FeatureFAQ theme={theme} />
            <FinalCTASection theme={theme} />
            <FooterSection theme={theme} />
          </div>
        </Container>
      </div>
    </div>
  );
}
