import React from 'react';
import { useLanguage } from './LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BookOpen, Users, Music, Palette, Trophy, Computer, Globe, Download } from 'lucide-react';

export function AcademicsPage() {
  const { t } = useLanguage();

  const curriculumLevels = [
    {
      title: t('preschool'),
      age: "Ages 3-5",
      description: "Foundation building through play, exploration, and early Christian education",
      subjects: ["Early Literacy", "Numeracy", "Bible Stories", "Creative Arts", "Physical Play"],
      image: "https://images.unsplash.com/photo-1666281269793-da06484657e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU4NjI4NTU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: t('primary'),
      age: "Ages 6-11",
      description: "Core academic foundation with Christian worldview integration",
      subjects: ["Mathematics", "English Language", "French", "Science", "Social Studies", "Bible Study", "ICT"],
      image: "https://images.unsplash.com/photo-1758270703813-2ecf235a6462?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzdHVkZW50cyUyMHN0dWR5aW5nJTIwdG9nZXRoZXJ8ZW58MXx8fHwxNzU4NTg5MDM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: t('juniorHigh'),
      age: "Ages 12-15",
      description: "Advanced preparation for senior high school and beyond",
      subjects: ["Advanced Mathematics", "Integrated Science", "English Language", "French", "Social Studies", "Religious & Moral Education", "ICT", "Technical Skills"],
      image: "https://images.unsplash.com/photo-1664382951771-40432ecc81bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHN8MTcxfHx0ZWFjaGVycyUyMGNsYXNzcm9vbSUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTg2Mjg1NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const extracurriculars = [
    {
      icon: <Trophy className="w-8 h-8 text-yellow-600" />,
      title: "Sports",
      activities: ["Football", "Basketball", "Athletics", "Table Tennis", "Volleyball"]
    },
    {
      icon: <Music className="w-8 h-8 text-purple-600" />,
      title: "Music & Arts",
      activities: ["Choir", "Drama Club", "Musical Instruments", "Dance", "Art & Craft"]
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Clubs",
      activities: ["Debate Club", "Science Club", "French Club", "Environmental Club", "Bible Study Groups"]
    },
    {
      icon: <Computer className="w-8 h-8 text-green-600" />,
      title: "Technology",
      activities: ["Computer Programming", "Robotics", "Digital Media", "Web Design", "ICT Skills"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-green-600 via-blue-600 to-purple-600 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1543109740-4bdb38fda756?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc3Jvb20lMjBjaGlsZHJlbiUyMGxlYXJuaW5nJTIwYm9va3N8ZW58MXx8fHwxNzU4NjY0MTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Children learning in classroom"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-green-600/30 via-blue-600/40 to-purple-600/30 backdrop-blur-[1px]"></div>
        
        {/* Enhanced floating elements */}
        <div className="absolute top-20 left-10 animate-bounce">
          <BookOpen className="w-8 h-8 text-yellow-400 drop-shadow-lg" />
        </div>
        <div className="absolute top-32 right-16 animate-pulse">
          <Computer className="w-6 h-6 text-green-300 drop-shadow-lg" />
        </div>
        <div className="absolute bottom-32 left-20 animate-bounce delay-1000">
          <Globe className="w-8 h-8 text-blue-400 drop-shadow-lg" />
        </div>
        <div className="absolute top-1/2 left-1/4 animate-ping">
          <div className="w-4 h-4 bg-yellow-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-1/4 right-1/3 animate-pulse delay-500">
          <div className="w-6 h-6 bg-red-400 rounded-full opacity-40"></div>
        </div>
        <div className="absolute top-1/3 right-1/4 animate-bounce delay-700">
          <Star className="w-6 h-6 text-purple-400 drop-shadow-lg" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 animate-spin duration-[3000ms]">
          <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-30"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-7xl font-bold mb-6 drop-shadow-2xl animate-in slide-in-from-bottom-8 duration-1000">
            📚 {t('academics')} 📚
          </h1>
          <p className="text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed mb-8 drop-shadow-lg animate-in slide-in-from-bottom-6 duration-1000 delay-300">
            Nurturing Young Minds with Excellence, Faith, and Innovation! 🌟
          </p>
          <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-white px-8 py-3 rounded-full inline-block shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse animate-in slide-in-from-bottom-4 duration-1000 delay-500">
            <span className="font-bold text-lg">🎯 Building Tomorrow's Leaders Today 🎯</span>
          </div>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('curriculumOverview')}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="space-y-12">
            {curriculumLevels.map((level, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-green-50 border-l-4 border-green-500">
                    <CardHeader className="bg-gradient-to-r from-green-100 to-blue-100 rounded-t-lg">
                      <CardTitle className="text-2xl text-green-700 flex items-center gap-2">
                        <BookOpen className="w-6 h-6" />
                        {level.title}
                      </CardTitle>
                      <p className="text-blue-600 font-semibold bg-white px-3 py-1 rounded-full inline-block text-sm">{level.age}</p>
                    </CardHeader>
                    <CardContent className="p-6">
                      <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                        {level.description}
                      </p>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Palette className="w-5 h-5 text-purple-500" />
                          Key Subjects:
                        </h4>
                        <div className="flex flex-wrap gap-3">
                          {level.subjects.map((subject, subIndex) => (
                            <span key={subIndex} className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg transform hover:scale-105 transition-transform">
                              {subject}
                            </span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="relative overflow-hidden rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-300">
                    <ImageWithFallback
                      src={level.image}
                      alt={level.title}
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="font-bold text-lg">{level.title}</p>
                      <p className="text-sm opacity-90">{level.age}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Approach */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('teachingApproach')}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                {t('teachingDesc')}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <BookOpen className="w-6 h-6 text-green-600" />
                  <span>Interactive and student-centered learning</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Computer className="w-6 h-6 text-green-600" />
                  <span>Technology-enhanced education</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="w-6 h-6 text-green-600" />
                  <span>Bilingual instruction (English & French)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-6 h-6 text-green-600" />
                  <span>Small class sizes for personalized attention</span>
                </div>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1664382951771-40432ecc81bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHN8MTcxfHx0ZWFjaGVycyUyMGNsYXNzcm9vbSUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTg2Mjg1NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Teaching approach"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Extracurricular Activities */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('extracurricular')}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {extracurriculars.map((category, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">
                    {category.title}
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    {category.activities.map((activity, actIndex) => (
                      <li key={actIndex} className="text-sm">
                        {activity}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar Download */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Academic Calendar 2024-2025
          </h2>
          <p className="text-xl mb-8">
            Download our comprehensive academic calendar to stay updated with important dates and events.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Calendar (EN)
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3"
            >
              <Download className="w-5 h-5 mr-2" />
              Télécharger Calendrier (FR)
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}