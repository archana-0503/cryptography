import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { HideMessagePage } from './pages/HideMessagePage';
import { ExtractMessagePage } from './pages/ExtractMessagePage';
import { SecurityPage } from './pages/SecurityPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [scanlinesActive, setScanlinesActive] = useState(false);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setActivePage(hash);
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigateTo = (page) => {
    setActivePage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleScanlines = () => setScanlinesActive(!scanlinesActive);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'light bg-slate-50 text-slate-900'} ${scanlinesActive ? 'scanlines-overlay' : ''} cyber-grid-bg transition-colors duration-300 flex flex-col justify-between`}>
      <Navbar 
        activePage={activePage} 
        isDarkMode={isDarkMode} 
        onNavigate={navigateTo} 
        onToggleTheme={toggleTheme} 
        onToggleScanlines={toggleScanlines} 
      />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activePage === 'home' && <HomePage onNavigate={navigateTo} />}
        {activePage === 'about' && <AboutPage onNavigate={navigateTo} />}
        {activePage === 'how-it-works' && <HowItWorksPage onNavigate={navigateTo} />}
        {activePage === 'hide' && <HideMessagePage onNavigate={navigateTo} />}
        {activePage === 'extract' && <ExtractMessagePage onNavigate={navigateTo} />}
        {activePage === 'security' && <SecurityPage onNavigate={navigateTo} />}
        {activePage === 'contact' && <ContactPage onNavigate={navigateTo} />}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
