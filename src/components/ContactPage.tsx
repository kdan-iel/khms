import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function ContactPage() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-green-600" />,
      title: "Address",
      titleFr: "Adresse",
      details: [
        "P.O. Box 123, Lomé, Togo",
        "Behind Total Station, Agbalépédogan"
      ]
    },
    {
      icon: <Phone className="w-6 h-6 text-green-600" />,
      title: "Phone",
      titleFr: "Téléphone",
      details: [
        "+228 22 61 00 00",
        "+228 90 12 34 56"
      ]
    },
    {
      icon: <Mail className="w-6 h-6 text-green-600" />,
      title: "Email",
      titleFr: "Email",
      details: [
        "info@khms.tg",
        "admissions@khms.tg"
      ]
    },
    {
      icon: <Clock className="w-6 h-6 text-green-600" />,
      title: "Office Hours",
      titleFr: "Heures de Bureau",
      details: [
        language === 'en' ? "Monday - Friday: 7:00 AM - 5:00 PM" : "Lundi - Vendredi: 7h00 - 17h00",
        language === 'en' ? "Saturday: 8:00 AM - 12:00 PM" : "Samedi: 8h00 - 12h00"
      ]
    }
  ];

  const socialLinks = [
    {
      icon: <Facebook className="w-5 h-5" />,
      name: "Facebook",
      url: "#",
      color: "bg-blue-600 hover:bg-blue-700"
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      name: "Instagram",
      url: "#",
      color: "bg-pink-600 hover:bg-pink-700"
    },
    {
      icon: <Twitter className="w-5 h-5" />,
      name: "Twitter",
      url: "#",
      color: "bg-blue-400 hover:bg-blue-500"
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(language === 'en' ? 'Message sent successfully!' : 'Message envoyé avec succès!');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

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
            backgroundImage: `url('https://images.unsplash.com/photo-1727787571272-2d894258a1d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBvZmZpY2UlMjByZWNlcHRpb24lMjBjb250YWN0fGVufDF8fHx8MTc1ODgwNzM0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/70 to-green-700/80" />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-shadow-lg animate-in slide-in-from-bottom-8 duration-1000">
            📞 {language === 'en' ? 'Contact Us' : 'Contactez-Nous'} 📞
          </h1>
          <p className="text-xl lg:text-2xl mb-8 text-green-100 animate-in slide-in-from-bottom-6 duration-1000 delay-300">
            {language === 'en' 
              ? 'We\'d love to hear from you! Reach out to us for any inquiries about admissions, academics, or general information!'
              : 'Nous aimerions avoir de vos nouvelles ! Contactez-nous pour toute demande concernant les admissions, les études ou des informations générales!'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom-4 duration-1000 delay-500">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 transform hover:scale-105 transition-all duration-300">
              <p className="text-green-100 font-semibold">
                📱 {language === 'en' ? '+228 22 61 00 00' : '+228 22 61 00 00'}
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 transform hover:scale-105 transition-all duration-300">
              <p className="text-green-100 font-semibold">
                📧 {language === 'en' ? 'info@khms.tg' : 'info@khms.tg'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow border-green-100">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {info.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {language === 'en' ? info.title : info.titleFr}
                  </h3>
                  <div className="space-y-1">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-600 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="border-green-100">
                <CardHeader>
                  <CardTitle className="text-2xl text-green-600">
                    {language === 'en' ? 'Send us a Message' : 'Envoyez-nous un Message'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">{language === 'en' ? 'Full Name' : 'Nom Complet'} *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">{language === 'en' ? 'Email' : 'Email'} *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">{language === 'en' ? 'Phone' : 'Téléphone'}</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="subject">{language === 'en' ? 'Subject' : 'Sujet'} *</Label>
                        <Select value={formData.subject} onValueChange={(value) => handleInputChange('subject', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder={language === 'en' ? 'Select subject' : 'Sélectionner le sujet'} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="admissions">
                              {language === 'en' ? 'Admissions Inquiry' : 'Demande d\'Admission'}
                            </SelectItem>
                            <SelectItem value="academics">
                              {language === 'en' ? 'Academic Information' : 'Informations Académiques'}
                            </SelectItem>
                            <SelectItem value="visit">
                              {language === 'en' ? 'Schedule a Visit' : 'Planifier une Visite'}
                            </SelectItem>
                            <SelectItem value="fees">
                              {language === 'en' ? 'Fee Information' : 'Informations sur les Frais'}
                            </SelectItem>
                            <SelectItem value="general">
                              {language === 'en' ? 'General Inquiry' : 'Demande Générale'}
                            </SelectItem>
                            <SelectItem value="complaint">
                              {language === 'en' ? 'Complaint/Concern' : 'Plainte/Préoccupation'}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="message">{language === 'en' ? 'Message' : 'Message'} *</Label>
                      <Textarea
                        id="message"
                        rows={6}
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder={language === 'en' ? 'Please share your message or inquiry...' : 'Veuillez partager votre message ou demande...'}
                        required
                      />
                    </div>
                    
                    <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white">
                      {language === 'en' ? 'Send Message' : 'Envoyer le Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Map and Additional Info */}
            <div className="space-y-8">
              {/* Google Maps Placeholder */}
              <Card className="border-green-100">
                <CardHeader>
                  <CardTitle className="text-xl text-green-600">
                    {language === 'en' ? 'Find Us' : 'Trouvez-Nous'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <MapPin className="w-12 h-12 mx-auto mb-2 text-green-600" />
                      <p className="font-medium">
                        {language === 'en' ? 'Interactive Map' : 'Carte Interactive'}
                      </p>
                      <p className="text-sm">Kingdom Heritage Model School</p>
                      <p className="text-sm">Lomé, Togo</p>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">
                      {language === 'en' ? 'Directions:' : 'Directions:'}
                    </h4>
                    <p className="text-green-700 text-sm">
                      {language === 'en' 
                        ? 'Located behind Total Station in Agbalépédogan. Take the main road from downtown Lomé, and look for our green signage. Free parking available on campus.'
                        : 'Situé derrière la station Total à Agbalépédogan. Prenez la route principale du centre-ville de Lomé et cherchez notre signalisation verte. Parking gratuit disponible sur le campus.'
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="border-green-100">
                <CardHeader>
                  <CardTitle className="text-xl text-green-600">
                    {language === 'en' ? 'Follow Us' : 'Suivez-Nous'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    {language === 'en' 
                      ? 'Stay connected with us on social media for updates, photos, and announcements.'
                      : 'Restez connectés avec nous sur les réseaux sociaux pour les mises à jour, photos et annonces.'
                    }
                  </p>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        className={`${social.color} text-white p-3 rounded-full transition-colors`}
                        title={social.name}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact */}
              <Card className="border-green-100">
                <CardHeader>
                  <CardTitle className="text-xl text-green-600">
                    {language === 'en' ? 'Quick Contact' : 'Contact Rapide'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">
                          {language === 'en' ? 'Admissions Office' : 'Bureau des Admissions'}
                        </p>
                        <p className="text-sm text-gray-600">+228 22 61 00 00</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">
                          {language === 'en' ? 'General Inquiries' : 'Demandes Générales'}
                        </p>
                        <p className="text-sm text-gray-600">info@khms.tg</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">
                          {language === 'en' ? 'Best Time to Call' : 'Meilleur Moment pour Appeler'}
                        </p>
                        <p className="text-sm text-gray-600">
                          {language === 'en' ? '8:00 AM - 4:00 PM (Weekdays)' : '8h00 - 16h00 (Jours de semaine)'}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Quick Answers' : 'Réponses Rapides'}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-6 border-green-100 hover:shadow-lg transition-shadow">
              <h3 className="font-semibold text-lg mb-3 text-green-800">
                {language === 'en' ? 'What are your admission requirements?' : 'Quelles sont vos exigences d\'admission?'}
              </h3>
              <p className="text-gray-600 text-sm">
                {language === 'en' 
                  ? 'We require birth certificate, previous school records, medical records, and completed application form. Visit our Admissions page for detailed requirements.'
                  : 'Nous exigeons un certificat de naissance, des dossiers scolaires antérieurs, des dossiers médicaux et un formulaire de candidature complété. Visitez notre page Admissions pour les exigences détaillées.'
                }
              </p>
            </Card>
            
            <Card className="p-6 border-green-100 hover:shadow-lg transition-shadow">
              <h3 className="font-semibold text-lg mb-3 text-green-800">
                {language === 'en' ? 'Do you offer transportation?' : 'Offrez-vous le transport?'}
              </h3>
              <p className="text-gray-600 text-sm">
                {language === 'en' 
                  ? 'Yes, we provide school bus services to various locations around Lomé. Contact us for routes and transportation fees.'
                  : 'Oui, nous fournissons des services de bus scolaire vers diverses localités autour de Lomé. Contactez-nous pour les itinéraires et les frais de transport.'
                }
              </p>
            </Card>
            
            <Card className="p-6 border-green-100 hover:shadow-lg transition-shadow">
              <h3 className="font-semibold text-lg mb-3 text-green-800">
                {language === 'en' ? 'What languages do you teach in?' : 'Dans quelles langues enseignez-vous?'}
              </h3>
              <p className="text-gray-600 text-sm">
                {language === 'en' 
                  ? 'We provide bilingual education in English and French, preparing students for both national and international opportunities.'
                  : 'Nous offrons une éducation bilingue en anglais et en français, préparant les étudiants aux opportunités nationales et internationales.'
                }
              </p>
            </Card>
            
            <Card className="p-6 border-green-100 hover:shadow-lg transition-shadow">
              <h3 className="font-semibold text-lg mb-3 text-green-800">
                {language === 'en' ? 'Can I schedule a campus tour?' : 'Puis-je planifier une visite du campus?'}
              </h3>
              <p className="text-gray-600 text-sm">
                {language === 'en' 
                  ? 'Absolutely! We encourage prospective parents to visit our campus. Call us or fill out the contact form to schedule your visit.'
                  : 'Absolument! Nous encourageons les parents potentiels à visiter notre campus. Appelez-nous ou remplissez le formulaire de contact pour planifier votre visite.'
                }
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}