import React from 'react';
import { useLanguage } from './LanguageContext';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, Shield, Star, Users } from 'lucide-react';

export function AboutPage() {
  const { t } = useLanguage();

  const coreValues = [
    {
      icon: <Heart className="w-12 h-12 text-red-500" />,
      title: t('faith'),
      description: "Grounding all learning in Christian principles and biblical values"
    },
    {
      icon: <Shield className="w-12 h-12 text-blue-600" />,
      title: t('integrity'),
      description: "Building honest, trustworthy character in every student"
    },
    {
      icon: <Star className="w-12 h-12 text-yellow-600" />,
      title: t('excellence'),
      description: "Pursuing the highest standards in academics and character"
    },
    {
      icon: <Users className="w-12 h-12 text-green-600" />,
      title: t('service'),
      description: "Developing hearts of service to God and community"
    }
  ];

  const leadership = [
    {
      name: "Rev. Samuel Adjei",
      role: "Principal",
      image: "https://images.unsplash.com/photo-1638897212550-b0f4c5d8eb3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGVhY2hlciUyMG1hbGUlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzU4ODA3OTQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bio: "Rev. Adjei brings 15+ years of educational leadership and a passion for Christian education to KHMS."
    },
    {
      name: "Mrs. Grace Mensah",
      role: "Vice Principal",
      image: "https://images.unsplash.com/photo-1668752515680-075bf648d8fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGVhY2hlciUyMGZlbWFsZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NTg4MDc5NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bio: "Mrs. Mensah oversees curriculum development and ensures academic excellence across all levels."
    },
    {
      name: "Mr. Emmanuel Koffi",
      role: "Academic Director",
      image: "https://images.unsplash.com/photo-1664382951771-40432ecc81bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVycyUyMGNsYXNzcm9vbSUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTg2Mjg1NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bio: "Mr. Koffi leads our academic programs with innovative teaching methods and technology integration."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-green-600 via-blue-600 to-purple-600 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1632215861513-130b66fe97f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc3R1ZGVudHMlMjBjbGFzc3Jvb20lMjBsZWFybmluZ3xlbnwxfHx8fDE3NTg4MDc5NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="School building with students"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-green-600/30 via-blue-600/40 to-purple-600/30 backdrop-blur-[1px]"></div>
        
        {/* Enhanced floating elements */}
        <div className="absolute top-20 left-10 animate-bounce">
          <Heart className="w-8 h-8 text-red-400 drop-shadow-lg" />
        </div>
        <div className="absolute top-32 right-16 animate-pulse">
          <Star className="w-6 h-6 text-yellow-300 drop-shadow-lg" />
        </div>
        <div className="absolute bottom-32 left-20 animate-bounce delay-1000">
          <Shield className="w-8 h-8 text-blue-400 drop-shadow-lg" />
        </div>
        <div className="absolute top-1/2 left-1/4 animate-ping">
          <div className="w-4 h-4 bg-yellow-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-1/4 right-1/3 animate-pulse delay-500">
          <div className="w-6 h-6 bg-red-400 rounded-full opacity-40"></div>
        </div>
        <div className="absolute top-1/3 right-1/4 animate-bounce delay-700">
          <Users className="w-6 h-6 text-green-400 drop-shadow-lg" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-7xl font-bold mb-6 drop-shadow-2xl animate-in slide-in-from-bottom-8 duration-1000">
            🏫 {t('about')} 🏫
          </h1>
          <p className="text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed drop-shadow-lg animate-in slide-in-from-bottom-6 duration-1000 delay-300">
            {t('aboutSubtitle')} ✨
          </p>
          <div className="mt-8 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-white px-8 py-3 rounded-full inline-block shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse animate-in slide-in-from-bottom-4 duration-1000 delay-500">
            <span className="font-bold text-lg">📚 Excellence • Faith • Character 📚</span>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                {t('ourVision')}
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                {t('visionText')}
              </p>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                {t('ourMission')}
              </h2>
              <p className="text-lg text-gray-600">
                {t('missionText')}
              </p>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1651510621299-a54c896584a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZyUyMGV4dGVyaW9yJTIwYWZyaWNhfGVufDF8fHx8MTc1ODYyODU1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="School building"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brief History */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('ourStory')}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-green-50 via-white to-green-100 p-8 rounded-lg shadow-2xl border-2 border-green-200 hover:shadow-3xl transition-shadow duration-300">
              <p className="text-lg text-green-800 leading-relaxed mb-6">
                {t('foundedIn')} What started as a small preschool with 25 students has grown into a comprehensive 
                educational institution serving over 500 students from preschool through junior high school.
              </p>
              <p className="text-lg text-green-800 leading-relaxed mb-6">
                Our founders, Rev. Samuel and Mrs. Grace Adjei, recognized the need for an educational institution that 
                would not only provide academic excellence but also nurture the spiritual and moral development of young minds. 
                Today, KHMS stands as a beacon of hope in the community, producing graduates who excel academically and 
                demonstrate strong Christian character.
              </p>
              <p className="text-lg text-green-800 leading-relaxed">
                Through the years, we have maintained our commitment to combining rigorous academics with biblical values, 
                preparing students not just for higher education, but for life as godly leaders in their communities and beyond.
              </p>
              <div className="mt-6 w-20 h-1 bg-gradient-to-r from-green-400 to-green-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('coreValues')}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:rotate-1 border-2 border-transparent hover:border-green-300 bg-gradient-to-br from-green-50 via-white to-green-100 hover:from-green-100 hover:via-green-50 hover:to-white group">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                    <div className="p-4 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-lg">
                      {React.cloneElement(value.icon as React.ReactElement, { className: "w-12 h-12 text-white" })}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-green-800 group-hover:text-green-900 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-green-700 leading-relaxed group-hover:text-green-800 transition-colors">
                    {value.description}
                  </p>
                  <div className="mt-4 w-16 h-1 bg-gradient-to-r from-green-400 to-green-600 mx-auto rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('leadershipTeam')}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <Card key={index} className="text-center p-6 bg-gradient-to-br from-green-50 via-white to-green-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 border-2 border-transparent hover:border-green-300 group">
                <CardContent className="pt-6">
                  <div className="mb-6">
                    <ImageWithFallback
                      src={leader.image}
                      alt={leader.name}
                      className="w-32 h-32 object-cover rounded-full mx-auto shadow-lg border-4 border-green-200 group-hover:border-green-400 group-hover:scale-110 transition-all duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-green-900 group-hover:text-green-800 transition-colors">
                    {leader.name}
                  </h3>
                  <p className="text-green-600 font-medium mb-4 group-hover:text-green-700 transition-colors">
                    {leader.role}
                  </p>
                  <p className="text-green-700 text-sm group-hover:text-green-800 transition-colors">
                    {leader.bio}
                  </p>
                  <div className="mt-4 w-12 h-1 bg-gradient-to-r from-green-400 to-green-600 mx-auto rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}