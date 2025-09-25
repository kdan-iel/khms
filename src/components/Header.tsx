import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { Menu, X, Globe } from 'lucide-react';
import schoolLogo from 'figma:asset/c93e607303a53ead23b88460330c45d47b595e06.png';

interface HeaderProps {
  currentSection: string;
  setCurrentSection: (section: string) => void;
}

export function Header({ currentSection, setCurrentSection }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { key: 'home', label: t('home') },
    { key: 'about', label: t('about') },
    { key: 'academics', label: t('academics') },
    { key: 'admissions', label: t('admissions') },
    { key: 'gallery', label: t('gallery') },
    { key: 'news', label: t('news') },
    { key: 'contact', label: t('contact') }
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentSection('home')}>
            <div className="w-16 h-16 flex items-center justify-center">
              <img 
                src={schoolLogo} 
                alt="KHMS Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-green-600">KHMS</h1>
              <p className="text-sm text-gray-600">Kingdom Heritage Model School</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setCurrentSection(item.key)}
                className={`hover:text-green-600 transition-colors ${
                  currentSection === item.key ? 'text-green-600 font-medium' : 'text-gray-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Language Switcher & Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="flex items-center space-x-2 bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  language === 'en' ? 'bg-green-600 text-white' : 'text-gray-600 hover:text-green-600'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('fr')}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  language === 'fr' ? 'bg-green-600 text-white' : 'text-gray-600 hover:text-green-600'
                }`}
              >
                FR
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-gray-600 hover:text-green-600"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    setCurrentSection(item.key);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left py-2 px-4 rounded hover:bg-gray-50 transition-colors ${
                    currentSection === item.key ? 'text-green-600 font-medium bg-green-50' : 'text-gray-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}