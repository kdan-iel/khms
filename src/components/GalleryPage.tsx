import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Camera, Star, Heart, Sparkles } from 'lucide-react';

export function GalleryPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'events', label: t('events') },
    { key: 'sports', label: t('sports') },
    { key: 'academics', label: t('academics_filter') },
    { key: 'trips', label: t('trips') }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'academics',
      title: 'Science Laboratory',
      image: 'https://images.unsplash.com/photo-1758270703813-2ecf235a6462?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzdHVkZW50cyUyMHN0dWR5aW5nJTIwdG9nZXRoZXJ8ZW58MXx8fHwxNzU4NTg5MDM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 2,
      category: 'sports',
      title: 'Football Match',
      image: 'https://images.unsplash.com/photo-1532347870713-1cde076ece0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzcG9ydHMlMjBjaGlsZHJlbiUyMHBsYXlpbmd8ZW58MXx8fHwxNzU4NjI4NTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 3,
      category: 'events',
      title: 'Morning Assembly',
      image: 'https://images.unsplash.com/photo-1660795396971-3250d7c9f2bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHJpc3RpYW4lMjBzY2hvb2wlMjBzdHVkZW50cyUyMHByYXlpbmd8ZW58MXx8fHwxNzU4NjI4NTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 4,
      category: 'academics',
      title: 'Classroom Learning',
      image: 'https://images.unsplash.com/photo-1666281269793-da06484657e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY2hpbGRyZW4lMjBzY2hvb2wlMjBjbGFzc3Jvb218ZW58MXx8fHwxNzU4NjI4NTU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 5,
      category: 'trips',
      title: 'Educational Field Trip',
      image: 'https://images.unsplash.com/photo-1651510621299-a54c896584a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZyUyMGV4dGVyaW9yJTIwYWZyaWNhfGVufDF8fHx8MTc1ODYyODU1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 6,
      category: 'events',
      title: 'Graduation Ceremony',
      image: 'https://images.unsplash.com/photo-1664382951771-40432ecc81bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHN8MTcxfHx0ZWFjaGVycyUyMGNsYXNzcm9vbSUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTg2Mjg1NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 7,
      category: 'sports',
      title: 'Basketball Practice',
      image: 'https://images.unsplash.com/photo-1532347870713-1cde076ece0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzcG9ydHMlMjBjaGlsZHJlbiUyMHBsYXlpbmd8ZW58MXx8fHwxNzU4NjI4NTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 8,
      category: 'academics',
      title: 'Computer Class',
      image: 'https://images.unsplash.com/photo-1758270703813-2ecf235a6462?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzdHVkZW50cyUyMHN0dWR5aW5nJTIwdG9nZXRoZXJ8ZW58MXx8fHwxNzU4NTg5MDM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 9,
      category: 'events',
      title: 'Cultural Day',
      image: 'https://images.unsplash.com/photo-1666281269793-da06484657e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY2hpbGRyZW4lMjBzY2hvb2wlMjBjbGFzc3Jvb218ZW58MXx8fHwxNzU4NjI4NTU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 10,
      category: 'trips',
      title: 'Museum Visit',
      image: 'https://images.unsplash.com/photo-1651510621299-a54c896584a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZyUyMGV4dGVyaW9yJTIwYWZyaWNhfGVufDF8fHx8MTc1ODYyODU1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 11,
      category: 'sports',
      title: 'Athletic Day',
      image: 'https://images.unsplash.com/photo-1532347870713-1cde076ece0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzcG9ydHMlMjBjaGlsZHJlbiUyMHBsYXlpbmd8ZW58MXx8fHwxNzU4NjI4NTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 12,
      category: 'academics',
      title: 'Art Class',
      image: 'https://images.unsplash.com/photo-1758270703813-2ecf235a6462?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzdHVkZW50cyUyMHN0dWR5aW5nJTIwdG9nZXRoZXJ8ZW58MXx8fHwxNzU4NTg5MDM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-green-600 via-blue-600 to-purple-600 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1666281269793-da06484657e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY2hpbGRyZW4lMjBzY2hvb2wlMjBjbGFzc3Jvb218ZW58MXx8fHwxNzU4NjI4NTU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Students at school"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-green-600/30 via-blue-600/40 to-purple-600/30 backdrop-blur-[1px]"></div>
        
        {/* Enhanced floating elements */}
        <div className="absolute top-20 left-10 animate-bounce">
          <Camera className="w-8 h-8 text-yellow-400 drop-shadow-lg" />
        </div>
        <div className="absolute top-32 right-16 animate-pulse">
          <Star className="w-6 h-6 text-green-300 drop-shadow-lg" />
        </div>
        <div className="absolute bottom-32 left-20 animate-bounce delay-1000">
          <Heart className="w-8 h-8 text-red-400 drop-shadow-lg" />
        </div>
        <div className="absolute top-1/2 right-1/4 animate-ping">
          <Sparkles className="w-6 h-6 text-yellow-300 drop-shadow-lg" />
        </div>
        <div className="absolute top-1/3 left-1/3 animate-bounce delay-700">
          <div className="w-6 h-6 bg-purple-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-1/4 right-1/3 animate-pulse delay-500">
          <div className="w-4 h-4 bg-red-400 rounded-full opacity-80"></div>
        </div>
        <div className="absolute top-2/3 left-1/4 animate-spin duration-[4000ms]">
          <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-40"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-7xl font-bold mb-6 drop-shadow-2xl animate-in slide-in-from-bottom-8 duration-1000">
            📸 {t('gallery')} 📸
          </h1>
          <p className="text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed drop-shadow-lg animate-in slide-in-from-bottom-6 duration-1000 delay-300">
            {language === 'en' 
              ? 'Capturing moments of learning, growth, and joy at KHMS ✨'
              : 'Immortaliser les moments d\'apprentissage, de croissance et de joie à KHMS ✨'
            }
          </p>
          <div className="mt-8 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-white px-8 py-3 rounded-full inline-block shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse">
            <span className="font-bold text-lg">🌟 Memories in the Making 🌟</span>
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-12 bg-gradient-to-r from-green-50 to-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <Button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                variant={activeFilter === filter.key ? "default" : "outline"}
                className={`px-6 py-3 transform hover:scale-105 transition-all duration-300 shadow-lg ${
                  activeFilter === filter.key 
                    ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-xl' 
                    : 'text-green-700 hover:text-white hover:bg-green-600 border-2 border-green-500 hover:border-green-600 bg-white'
                }`}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <span className="text-sm bg-green-600 px-2 py-1 rounded-full capitalize">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No images found for this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              School Videos
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-600">School Virtual Tour</p>
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2">Welcome to KHMS</h3>
              <p className="text-gray-600 text-sm">Take a virtual tour of our beautiful campus and facilities.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-600">Student Testimonials</p>
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2">Our Students Speak</h3>
              <p className="text-gray-600 text-sm">Hear from our students about their KHMS experience.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}