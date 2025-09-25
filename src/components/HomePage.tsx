import React from 'react';
import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, BookOpen, Shield, Trophy, Star, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import schoolLogo from 'figma:asset/c93e607303a53ead23b88460330c45d47b595e06.png';

interface HomePageProps {
  setCurrentSection: (section: string) => void;
}

export function HomePage({ setCurrentSection }: HomePageProps) {
  const { t, language } = useLanguage();

  const highlights = [
    {
      icon: <Heart className="w-8 h-8 text-red-500" />,
      title: t('faithBased'),
      description: t('faithBasedDesc')
    },
    {
      icon: <BookOpen className="w-8 h-8 text-green-600" />,
      title: t('academicExcellence'),
      description: t('academicExcellenceDesc')
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: t('discipline'),
      description: t('disciplineDesc')
    },
    {
      icon: <Trophy className="w-8 h-8 text-yellow-600" />,
      title: t('safety'),
      description: t('safetyDesc')
    }
  ];

  const testimonials = [
    {
      name: "Mary Adjei",
      role: "Parent",
      roleFr: "Maman d'élève",
      text: "KHMS has transformed my daughter's life. The Christian values and excellent education have prepared her for a bright future.",
      textFr: "KHMS a complètement transformé la vie de ma fille. Les valeurs chrétiennes et l'excellence de l'enseignement l'ont préparée pour un avenir prometteur."
    },
    {
      name: "Dr. Emmanuel Koffi",
      role: "Alumni Parent",
      roleFr: "Parent d'Ancien Élève",
      text: "My son graduated from KHMS with strong character and academic excellence. I highly recommend this school.",
      textFr: "Mon fils a obtenu son diplôme de KHMS avec un caractère solide et une excellence académique remarquable. Je recommande chaleureusement cette école."
    },
    {
      name: "Sarah Mensah",
      role: "Former Student",
      roleFr: "Ancienne Élève",
      text: "The foundation I received at KHMS helped me excel in university and in my career. Forever grateful!",
      textFr: "Les bases solides que j'ai acquises à KHMS m'ont permis d'exceller à l'université et dans ma carrière. Éternellement reconnaissante !"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-green-600 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1710075748736-cd65c65143f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc2Nob29sJTIwYnVpbGRpbmclMjBjYW1wdXN8ZW58MXx8fHwxNzU4ODA5MzE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="KHMS School Building"
            className="w-full h-full object-cover opacity-70"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-green-600/40 via-blue-600/30 to-purple-600/40 backdrop-blur-[1px]"></div>
        
        {/* Dynamic floating elements */}
        <div className="absolute top-20 left-10 animate-bounce">
          <Sparkles className="w-8 h-8 text-yellow-400 drop-shadow-lg" />
        </div>
        <div className="absolute top-32 right-16 animate-pulse">
          <Star className="w-6 h-6 text-yellow-300 drop-shadow-lg" />
        </div>
        <div className="absolute bottom-32 left-20 animate-bounce delay-1000">
          <Heart className="w-8 h-8 text-red-400 drop-shadow-lg" />
        </div>
        <div className="absolute top-1/2 left-1/4 animate-ping">
          <div className="w-4 h-4 bg-yellow-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-1/4 right-1/3 animate-pulse delay-500">
          <div className="w-6 h-6 bg-red-400 rounded-full opacity-40"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* School Logo with enhanced animation */}
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 lg:w-40 lg:h-40 bg-white/20 rounded-full p-4 backdrop-blur-md border-2 border-white/30 shadow-2xl transform hover:scale-110 transition-all duration-300 animate-pulse">
              <img 
                src={schoolLogo} 
                alt="KHMS Logo" 
                className="w-full h-full object-contain filter drop-shadow-lg"
              />
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-7xl font-bold mb-6 animate-fade-in drop-shadow-2xl">
            {t('heroSlogan')}
          </h1>
          <p className="text-xl lg:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
            {t('heroSubtitle')}
          </p>
          
          {/* Enhanced fun tagline */}
          <div className="mb-8 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-white px-8 py-3 rounded-full inline-block shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse">
            <span className="font-bold text-lg">🌟 RAISING FUTURE LEADERS 🌟</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 shadow-xl transform hover:scale-105 transition-all duration-200"
              onClick={() => setCurrentSection('admissions')}
            >
              {t('enrollNow')} 🎒
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 shadow-xl transform hover:scale-105 transition-all duration-200"
              onClick={() => setCurrentSection('contact')}
            >
              {t('bookVisit')} 📅
            </Button>
          </div>
        </div>
      </section>

      {/* Image Showcase */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative overflow-hidden rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1632215861513-130b66fe97f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc3R1ZGVudHMlMjBjbGFzc3Jvb20lMjBsZWFybmluZ3xlbnwxfHx8fDE3NTg4MDc5NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students in classroom"
                className="w-full h-64 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-green-800 to-transparent p-4">
                <p className="text-white font-medium">{t('interactiveLearning')}</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1651291491616-9e66565a6f59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHJpc3RpYW4lMjBzY2hvb2wlMjBzdHVkZW50cyUyMHByYXlpbmd8ZW58MXx8fHwxNzU4ODA3OTQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students praying"
                className="w-full h-64 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-green-800 to-transparent p-4">
                <p className="text-white font-medium">{t('spiritualGrowth')}</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1609264076154-3231eb5655a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHNwb3J0cyUyMHBsYXlpbmclMjBvdXRkb29yc3xlbnwxfHx8fDE3NTg4MDc5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students playing sports"
                className="w-full h-64 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-green-800 to-transparent p-4">
                <p className="text-white font-medium">{t('physicalDevelopment')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose KHMS */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('whyChoose')}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:rotate-1 border-2 border-transparent hover:border-green-300 bg-gradient-to-br from-green-50 via-white to-green-100 hover:from-green-100 hover:via-green-50 hover:to-white group">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                    <div className="p-4 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-lg">
                      {React.cloneElement(highlight.icon as React.ReactElement, { className: "w-8 h-8 text-white" })}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-green-800 group-hover:text-green-900 transition-colors">
                    {highlight.title}
                  </h3>
                  <p className="text-green-700 leading-relaxed group-hover:text-green-800 transition-colors">
                    {highlight.description}
                  </p>
                  <div className="mt-4 w-16 h-1 bg-gradient-to-r from-green-400 to-green-600 mx-auto rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('whatParentsSay')}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 bg-gradient-to-br from-green-50 via-white to-green-100 border-l-4 border-green-500 hover:border-green-400 group">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="flex text-green-500 group-hover:text-green-600 transition-colors">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current animate-pulse hover:scale-110 transition-transform" style={{animationDelay: `${i * 100}ms`}} />
                      ))}
                    </div>
                  </div>
                  <p className="text-green-800 mb-6 italic text-lg leading-relaxed group-hover:text-green-900 transition-colors">
                    "{language === 'fr' ? testimonial.textFr : testimonial.text}"
                  </p>
                  <div className="text-center">
                    <p className="font-semibold text-green-900 text-lg">{testimonial.name}</p>
                    <p className="text-sm text-green-600 font-medium">{language === 'fr' ? testimonial.roleFr : testimonial.role}</p>
                  </div>
                  <div className="mt-4 w-12 h-1 bg-gradient-to-r from-green-400 to-green-600 mx-auto rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-green-600 via-green-700 to-green-800 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce"></div>
          <div className="absolute bottom-10 right-10 w-16 h-16 bg-yellow-400/20 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 left-1/3 w-12 h-12 bg-red-400/20 rounded-full animate-ping"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 drop-shadow-lg">
            {t('readyToJoin')}
          </h2>
          <p className="text-xl mb-8 drop-shadow-md">
            {t('giftOfEducation')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-3 shadow-2xl transform hover:scale-105 transition-all duration-300"
              onClick={() => setCurrentSection('admissions')}
            >
              {t('enrollNow')} 🎒
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 shadow-2xl transform hover:scale-105 transition-all duration-300"
              onClick={() => setCurrentSection('contact')}
            >
              {t('bookVisit')} 📅
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}