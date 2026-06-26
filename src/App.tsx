import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoFeatures from './components/BentoFeatures';
import AppShowcase from './components/AppShowcase';
import InstallTutorial from './components/InstallTutorial';
import SecuritySection from './components/SecuritySection';
import WorkflowSteps from './components/WorkflowSteps';
import Disclaimer from './components/Disclaimer';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('hero');

  const handleNavigation = (sectionId: string) => {
    setActiveTab(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset scrolling slightly to account for the sticky navbar
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 selection:bg-primary/20 selection:text-primary">
      {/* Sticky top-level clinical navigation */}
      <Navbar onNavigate={handleNavigation} activeTab={activeTab} />

      {/* Hero presentation with active mockups */}
      <Hero 
        onExploreShowcase={() => handleNavigation('showcase')} 
        onExploreInstall={() => handleNavigation('install')} 
      />

      {/* Core benefits & Features bento grid */}
      <BentoFeatures />

      {/* Interactive App Showcase showing screens */}
      <AppShowcase />

      {/* APK Direct installation tutorial */}
      <InstallTutorial />

      {/* Medical data protection and storage architectures */}
      <SecuritySection />

      {/* 4-Step clear workflow sequence */}
      <WorkflowSteps />

      {/* Patient safety constraints & medical liabilities warning */}
      <Disclaimer />

      {/* CTA download and research affiliation footnote */}
      <Footer />
    </div>
  );
}
