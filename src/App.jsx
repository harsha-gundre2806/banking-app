import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout & UI
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import SkipLink from './components/layout/SkipLink';

// Accessibility Features
import ContrastToggle from './components/accessibility/ContrastToggle';
import LanguageToggle from './components/accessibility/LanguageToggle';
import VoiceAssistant from './components/accessibility/VoiceAssistant';

// Containers & Hooks
import SessionGuard from './containers/SessionGuard';
import useAriaAnnounce from './hooks/useAriaAnnounce';

// Pages
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import TransferMoney from './pages/TransferMoney';
import CompanionAccess from './pages/CompanionAccess';

export default function App() {
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isSimplified, setIsSimplified] = useState(false);
  const { AnnouncementRegion, announce } = useAriaAnnounce();

  // Innovation: Announce theme changes to screen readers
  useEffect(() => {
    const theme = isHighContrast ? "High contrast mode enabled" : "Standard contrast mode enabled";
    const language = isSimplified ? "Simplified language enabled" : "Standard banking terms enabled";
    announce(`${theme}. ${language}.`);
  }, [isHighContrast, isSimplified, announce]);

  return (
    <Router>
      {/* The 'high-contrast' class on the root allows you to use 
          Tailwind's 'group' or 'selection' modifiers for global accessibility styling.
      */}
      <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isHighContrast ? 'high-contrast bg-black text-yellow-400' : 'bg-gray-50 text-gray-900'
      }`}>
        
        {/* 1. Essential Accessibility Layers (Top of DOM for Screen Readers) */}
        <SkipLink />
        <AnnouncementRegion />
        <SessionGuard />
        
        {/* 2. Global Navigation */}
        <Navbar />

        {/* 3. Accessible Toolbar 
            WCAG 2.1 Principle: Make it easy for users to find accessibility settings.
        */}
        
        <div 
          className={`border-b p-3 flex justify-center items-center gap-6 shadow-md ${
            isHighContrast ? 'bg-zinc-900 border-yellow-400' : 'bg-white border-gray-200'
          }`} 
          role="toolbar" 
          aria-label="Accessibility Preference Tools"
        >
          <ContrastToggle 
            isHighContrast={isHighContrast} 
            setIsHighContrast={setIsHighContrast} 
          />
          <div className="h-8 w-px bg-gray-300" aria-hidden="true" />
          <LanguageToggle 
            isSimplified={isSimplified} 
            setIsSimplified={setIsSimplified} 
          />
        </div>

        {/* 4. Main Content 
            Note: id="main-content" must match the href in SkipLink.jsx
        */}
        <main 
          id="main-content" 
          className="flex-grow container mx-auto py-10 px-4 focus:outline-none" 
          tabIndex="-1"
        >
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route 
              path="/dashboard" 
              element={<Dashboard isSimplified={isSimplified} />} 
            />
            <Route 
              path="/transfers" 
              element={<TransferMoney isSimplified={isSimplified} />} 
            />
            <Route 
              path="/history" 
              element={<Transactions isSimplified={isSimplified} />} 
            />
            <Route 
              path="/companion" 
              element={<CompanionAccess />} 
            />
          </Routes>
        </main>

        {/* 5. Floating Beyond-WCAG Innovation */}
        <VoiceAssistant />

        <Footer />
      </div>
    </Router>
  );
}