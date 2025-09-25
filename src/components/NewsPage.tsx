import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, Clock, User, Mail, ArrowRight } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function NewsPage() {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState('');

  const newsArticles = [
    {
      id: 1,
      title: "KHMS Students Excel in National Science Competition",
      titleFr: "Les étudiants de KHMS excellent dans la compétition nationale des sciences",
      excerpt: "Our students secured top positions in the annual National Science Competition, showcasing their exceptional academic prowess.",
      excerptFr: "Nos étudiants ont obtenu les meilleures places dans la compétition nationale des sciences annuelle, démontrant leur excellence académique exceptionnelle.",
      date: "2024-09-15",
      author: "Mrs. Grace Mensah",
      category: "Academic",
      categoryFr: "Académique",
      image: "https://images.unsplash.com/photo-1758270703813-2ecf235a6462?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzdHVkZW50cyUyMHN0dWR5aW5nJTIwdG9nZXRoZXJ8ZW58MXx8fHwxNzU4NTg5MDM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: true
    },
    {
      id: 2,
      title: "New Computer Laboratory Opens",
      titleFr: "Ouverture du nouveau laboratoire informatique",
      excerpt: "KHMS inaugurates a state-of-the-art computer laboratory equipped with modern technology to enhance digital learning.",
      excerptFr: "KHMS inaugure un laboratoire informatique de pointe équipé de technologies modernes pour améliorer l'apprentissage numérique.",
      date: "2024-09-10",
      author: "Mr. Emmanuel Koffi",
      category: "Infrastructure",
      categoryFr: "Infrastructure",
      image: "https://images.unsplash.com/photo-1664382951771-40432ecc81bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHN8MTcxfHx0ZWFjaGVycyUyMGNsYXNzcm9vbSUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTg2Mjg1NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      id: 3,
      title: "Annual Sports Day Celebration",
      titleFr: "Célébration de la journée sportive annuelle",
      excerpt: "Students showcased their athletic talents in a spectacular sports day filled with competition and team spirit.",
      excerptFr: "Les étudiants ont démontré leurs talents athlétiques lors d'une journée sportive spectaculaire remplie de compétition et d'esprit d'équipe.",
      date: "2024-09-05",
      author: "Coach Michael Asante",
      category: "Sports",
      categoryFr: "Sports",
      image: "https://images.unsplash.com/photo-1532347870713-1cde076ece0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzcG9ydHMlMjBjaGlsZHJlbiUyMHBsYXlpbmd8ZW58MXx8fHwxNzU4NjI4NTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      id: 4,
      title: "Parent-Teacher Conference Success",
      titleFr: "Succès de la conférence parents-enseignants",
      excerpt: "Over 95% parent attendance at our quarterly conference, demonstrating strong school-home partnerships.",
      excerptFr: "Plus de 95% de participation des parents à notre conférence trimestrielle, démontrant de solides partenariats école-maison.",
      date: "2024-08-28",
      author: "Rev. Samuel Adjei",
      category: "Community",
      categoryFr: "Communauté",
      image: "https://images.unsplash.com/photo-1666281269793-da06484657e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY2hpbGRyZW4lMjBzY2hvb2wlMjBjbGFzc3Jvb218ZW58MXx8fHwxNzU4NjI4NTU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      id: 5,
      title: "New Academic Year Begins",
      titleFr: "Début de la nouvelle année académique",
      excerpt: "KHMS welcomes 50 new students to our growing family as we begin the 2024-2025 academic year.",
      excerptFr: "KHMS accueille 50 nouveaux étudiants dans notre famille grandissante alors que nous commençons l'année académique 2024-2025.",
      date: "2024-08-15",
      author: "Admin Office",
      category: "General",
      categoryFr: "Général",
      image: "https://images.unsplash.com/photo-1651510621299-a54c896584a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZyUyMGV4dGVyaW9yJTIwYWZyaWNhfGVufDF8fHx8MTc1ODYyODU1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "Open House Day",
      titleFr: "Journée portes ouvertes",
      date: "2024-10-15",
      time: "9:00 AM - 3:00 PM",
      description: "Visit our campus and meet our teachers and students",
      descriptionFr: "Visitez notre campus et rencontrez nos enseignants et étudiants"
    },
    {
      id: 2,
      title: "Science Exhibition",
      titleFr: "Exposition scientifique",
      date: "2024-10-22",
      time: "10:00 AM - 2:00 PM",
      description: "Students showcase their innovative science projects",
      descriptionFr: "Les étudiants présentent leurs projets scientifiques innovants"
    },
    {
      id: 3,
      title: "Christmas Concert",
      titleFr: "Concert de Noël",
      date: "2024-12-18",
      time: "6:00 PM - 8:00 PM",
      description: "Join us for our annual Christmas celebration",
      descriptionFr: "Rejoignez-nous pour notre célébration annuelle de Noël"
    },
    {
      id: 4,
      title: "Inter-School Quiz Competition",
      titleFr: "Compétition de quiz inter-écoles",
      date: "2024-11-08",
      time: "1:00 PM - 4:00 PM",
      description: "KHMS hosts regional schools for academic competition",
      descriptionFr: "KHMS accueille les écoles régionales pour une compétition académique"
    }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success(language === 'en' ? 'Successfully joined WhatsApp channel!' : 'Vous avez rejoint notre canal WhatsApp avec succès!');
      setEmail('');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString(language === 'en' ? 'en-US' : 'fr-FR', options);
  };

  const featuredArticle = newsArticles.find(article => article.featured);
  const regularArticles = newsArticles.filter(article => !article.featured);

  return (
    <div className="min-h-screen py-16">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center text-white overflow-hidden">
        {/* Floating elements */}
        <div className="absolute top-20 left-10 animate-bounce z-20">
          <div className="w-8 h-8 bg-yellow-400 rounded-full opacity-60 animate-pulse"></div>
        </div>
        <div className="absolute top-32 right-16 animate-pulse z-20">
          <div className="w-6 h-6 bg-red-400 rounded-full opacity-80"></div>
        </div>
        <div className="absolute bottom-32 left-20 animate-bounce delay-1000 z-20">
          <div className="w-10 h-10 bg-green-400 rounded-full opacity-50"></div>
        </div>
        <div className="absolute top-1/2 right-1/4 animate-ping z-20">
          <div className="w-4 h-4 bg-blue-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-1/3 left-1/3 animate-spin duration-[3000ms] z-20">
          <div className="w-6 h-6 bg-purple-400 rounded-full opacity-40"></div>
        </div>
        
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1585813298582-5dd141f4a5b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBuZXdzJTIwYnVsbGV0aW4lMjBib2FyZHxlbnwxfHx8fDE3NTg4MDczNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/70 to-green-700/80" />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-shadow-lg animate-in slide-in-from-bottom-8 duration-1000">
            📰 {language === 'en' ? 'News & Updates' : 'Actualités & Mises à Jour'} 📰
          </h1>
          <p className="text-xl lg:text-2xl mb-8 text-green-100 animate-in slide-in-from-bottom-6 duration-1000 delay-300">
            {language === 'en' 
              ? 'Stay informed about the latest happenings, achievements, and events at Kingdom Heritage Model School!'
              : 'Restez informés des dernières actualités, réalisations et événements à l\'École Modèle Kingdom Heritage!'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom-4 duration-1000 delay-500">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 transform hover:scale-105 transition-all duration-300">
              <p className="text-green-100 font-semibold">
                🔥 {language === 'en' ? 'Latest Updates' : 'Dernières Actualités'} 🔥
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 transform hover:scale-105 transition-all duration-300">
              <p className="text-green-100">
                {language === 'en' ? 'Upcoming Events' : 'Événements à Venir'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="bg-red-600 text-white px-4 py-2 text-sm mb-4">
                {language === 'en' ? 'Featured' : 'À la Une'}
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {language === 'en' ? 'Latest News' : 'Dernières Nouvelles'}
              </h2>
              <div className="w-24 h-1 bg-green-600 mx-auto"></div>
            </div>
            
            <Card className="overflow-hidden shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative">
                  <ImageWithFallback
                    src={featuredArticle.image}
                    alt={language === 'en' ? featuredArticle.title : featuredArticle.titleFr}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-green-600 text-white">
                    {language === 'en' ? featuredArticle.category : featuredArticle.categoryFr}
                  </Badge>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 text-gray-500 text-sm mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(featuredArticle.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{featuredArticle.author}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {language === 'en' ? featuredArticle.title : featuredArticle.titleFr}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {language === 'en' ? featuredArticle.excerpt : featuredArticle.excerptFr}
                  </p>
                  <Button className="bg-green-600 hover:bg-green-700 text-white self-start">
                    {language === 'en' ? 'Read More' : 'Lire Plus'} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* News Articles Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Recent Articles' : 'Articles Récents'}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article) => (
              <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <ImageWithFallback
                    src={article.image}
                    alt={language === 'en' ? article.title : article.titleFr}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-green-600 text-white text-xs">
                    {language === 'en' ? article.category : article.categoryFr}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 text-gray-500 text-sm mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(article.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>{article.author}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {language === 'en' ? article.title : article.titleFr}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {language === 'en' ? article.excerpt : article.excerptFr}
                  </p>
                  <Button variant="outline" size="sm" className="text-green-600 border-green-600 hover:bg-green-50">
                    {language === 'en' ? 'Read More' : 'Lire Plus'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Upcoming Events' : 'Événements à Venir'}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-0">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-600 text-white p-3 rounded-lg text-center min-w-[80px]">
                      <div className="text-sm font-medium">
                        {new Date(event.date).toLocaleDateString(language === 'en' ? 'en-US' : 'fr-FR', { month: 'short' })}
                      </div>
                      <div className="text-2xl font-bold">
                        {new Date(event.date).getDate()}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {language === 'en' ? event.title : event.titleFr}
                      </h3>
                      <div className="flex items-center text-gray-600 text-sm mb-2">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{event.time}</span>
                      </div>
                      <p className="text-gray-600">
                        {language === 'en' ? event.description : event.descriptionFr}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Channel Subscription */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            {language === 'en' ? 'Stay Connected' : 'Restez Connectés'}
          </h2>
          <p className="text-xl mb-8">
            {language === 'en' 
              ? 'Join our WhatsApp channel and never miss important updates from KHMS'
              : 'Rejoignez notre canal WhatsApp et ne manquez jamais les mises à jour importantes de KHMS'
            }
          </p>
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder={language === 'en' ? 'Enter your email address' : 'Entrez votre adresse email'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white text-gray-900"
                required
              />
              <Button 
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white px-8"
              >
                <Mail className="w-4 h-4 mr-2" />
                {language === 'en' ? 'Join Channel' : 'Rejoindre'}
              </Button>
            </div>
          </form>
          <p className="text-sm text-green-100 mt-4">
            {language === 'en' 
              ? 'Choose your language preference: English or French updates available'
              : 'Choisissez votre préférence linguistique : mises à jour en anglais ou en français disponibles'
            }
          </p>
        </div>
      </section>
    </div>
  );
}