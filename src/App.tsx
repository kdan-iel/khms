import React, { useState } from 'react';
import { LanguageProvider } from './components/LanguageContext';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { AcademicsPage } from './components/AcademicsPage';
import { AdmissionsPage } from './components/AdmissionsPage';
import { GalleryPage } from './components/GalleryPage';
import { NewsPage } from './components/NewsPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [currentSection, setCurrentSection] = useState('home');

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home':
        return <HomePage setCurrentSection={setCurrentSection} />;
      case 'about':
        return <AboutPage />;
      case 'academics':
        return <AcademicsPage />;
      case 'admissions':
        return <AdmissionsPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'news':
        return <NewsPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage setCurrentSection={setCurrentSection} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header 
          currentSection={currentSection} 
          setCurrentSection={setCurrentSection} 
        />
        <main>
          {renderCurrentSection()}
        </main>
        <Footer setCurrentSection={setCurrentSection} />
        <Toaster />
      </div>
    </LanguageProvider>
  );
}