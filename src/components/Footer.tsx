import React from 'react';
import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

interface FooterProps {
  setCurrentSection: (section: string) => void;
}

export function Footer({ setCurrentSection }: FooterProps) {
  const { t } = useLanguage();

  const quickLinks = [
    { key: 'home', label: t('home') },
    { key: 'about', label: t('about') },
    { key: 'academics', label: t('academics') },
    { key: 'admissions', label: t('admissions') },
    { key: 'gallery', label: t('gallery') },
    { key: 'news', label: t('news') },
    { key: 'contact', label: t('contact') }
  ];

  const socialLinks = [
    {
      icon: <Facebook className="w-5 h-5" />,
      name: "Facebook",
      url: "#"
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      name: "Instagram", 
      url: "#"
    },
    {
      icon: <Twitter className="w-5 h-5" />,
      name: "Twitter",
      url: "#"
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">K</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">KHMS</h3>
                <p className="text-gray-300 text-sm">Kingdom Heritage Model School</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Providing quality Christian education that nurtures young minds for excellence in academics, 
              character, and service to God and community.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-4 h-4 text-green-400" />
                <span className="text-sm">{t('address')}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-sm">+228 22 61 00 00</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-4 h-4 text-green-400" />
                <span className="text-sm">info@khms.tg</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              {t('quickLinks')}
            </h4>
            <nav className="space-y-2">
              {quickLinks.map((link) => (
                <button
                  key={link.key}
                  onClick={() => setCurrentSection(link.key)}
                  className="block text-gray-300 hover:text-green-400 transition-colors text-sm"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Social Media & WhatsApp */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              {t('followUs')}
            </h4>
            <div className="flex space-x-3 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="bg-gray-800 hover:bg-green-600 text-white p-2 rounded-full transition-colors"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg">
              <h5 className="font-medium text-white mb-2">Stay Updated</h5>
              <p className="text-gray-400 text-xs mb-3">
                Get latest news and events from KHMS
              </p>
              <Button 
                size="sm" 
                className="bg-green-600 hover:bg-green-700 text-white w-full"
                onClick={() => setCurrentSection('news')}
              >
                Join WhatsApp Channel
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              {t('copyright')}
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}