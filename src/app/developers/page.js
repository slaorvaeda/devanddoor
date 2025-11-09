'use client';

import { useMemo, useState } from 'react';
import BackgroundGlow from '../BackgroundGlow';
import Container from '../Container';
import DeveloperBuildSteps from '../DeveloperBuildSteps';
import DeveloperHero from '../DeveloperHero';
import DeveloperHighlightGrid from '../DeveloperHighlightGrid';
import DeveloperResourceHub from '../DeveloperResourceHub';
import DeveloperSDKShowcase from '../DeveloperSDKShowcase';
import DeveloperFAQ from '../DeveloperFAQ';
import DeveloperCodeShowcase from '../DeveloperCodeShowcase';
import FinalCTASection from '../FinalCTASection';
import FooterSection from '../FooterSection';
import Navbar from '../Navbar';

export default function DevelopersPage() {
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
            <DeveloperHero theme={theme} />
            <DeveloperHighlightGrid theme={theme} />
            <DeveloperBuildSteps theme={theme} />
            <DeveloperCodeShowcase theme={theme} />
            <DeveloperSDKShowcase theme={theme} />
            <DeveloperResourceHub theme={theme} />
            <DeveloperFAQ theme={theme} />
            <FinalCTASection theme={theme} />
            <FooterSection theme={theme} />
          </div>
        </Container>
      </div>
    </div>
  );
}

