import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { CheckCircle, FileText, Users, GraduationCap, DollarSign, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

export function AdmissionsPage() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    studentName: '',
    dateOfBirth: '',
    gender: '',
    gradeLevel: '',
    parentName: '',
    email: '',
    phone: '',
    address: '',
    previousSchool: '',
    specialNeeds: ''
  });

  const admissionSteps = [
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: language === 'en' ? 'Schedule Visit' : 'Planifier la Visite',
      description: language === 'en' ? "Schedule a visit to tour our facilities and meet our staff" : "Planifiez une visite pour visiter nos installations et rencontrer notre personnel"
    },
    {
      icon: <FileText className="w-8 h-8 text-green-600" />,
      title: language === 'en' ? 'Submit Application' : 'Soumettre la Candidature',
      description: language === 'en' ? "Complete and submit the online application form" : "Complétez et soumettez le formulaire de candidature en ligne"
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-green-600" />,
      title: language === 'en' ? 'Assessment' : 'Évaluation',
      description: language === 'en' ? "Student takes age-appropriate entrance assessment" : "L'étudiant passe une évaluation d'entrée adaptée à son âge"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-green-600" />,
      title: language === 'en' ? 'Admission Decision' : 'Décision d\'Admission',
      description: language === 'en' ? "Receive admission decision and enrollment instructions" : "Recevez la décision d'admission et les instructions d'inscription"
    }
  ];

  const requirements = [
    "Birth certificate or valid identification",
    "Previous school records and transcripts",
    "Medical records and immunization certificates",
    "Two recent passport-size photographs",
    "Completed application form",
    "Application fee payment"
  ];

  const faqData = [
    {
      question: "What is the application deadline?",
      questionFr: "Quelle est la date limite de candidature?",
      answer: "We accept applications year-round, but we recommend applying by March for the following academic year to ensure placement.",
      answerFr: "Nous acceptons les candidatures toute l'année, mais nous recommandons de postuler avant mars pour l'année académique suivante pour assurer une place."
    },
    {
      question: "What are the school fees?",
      questionFr: "Quels sont les frais de scolarité?",
      answer: "School fees vary by grade level. Please contact our admissions office for current fee structure and payment plans.",
      answerFr: "Les frais de scolarité varient selon le niveau. Veuillez contacter notre bureau des admissions pour la structure tarifaire actuelle et les plans de paiement."
    },
    {
      question: "Do you offer scholarships?",
      questionFr: "Offrez-vous des bourses d'études?",
      answer: "Yes, we offer need-based scholarships and academic merit awards. Applications are reviewed on a case-by-case basis.",
      answerFr: "Oui, nous offrons des bourses basées sur les besoins et des prix au mérite académique. Les candidatures sont examinées au cas par cas."
    },
    {
      question: "What is the student-teacher ratio?",
      questionFr: "Quel est le ratio élèves-enseignant?",
      answer: "We maintain small class sizes with a maximum ratio of 20:1 to ensure personalized attention for each student.",
      answerFr: "Nous maintenons de petites classes avec un ratio maximum de 20:1 pour assurer une attention personnalisée à chaque élève."
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(language === 'en' ? 'Application submitted successfully!' : 'Candidature soumise avec succès!');
    // Reset form
    setFormData({
      studentName: '',
      dateOfBirth: '',
      gender: '',
      gradeLevel: '',
      parentName: '',
      email: '',
      phone: '',
      address: '',
      previousSchool: '',
      specialNeeds: ''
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
        
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1633111158093-c51d43175b77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBhZG1pc3Npb24lMjBhcHBsaWNhdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NTg4MDc1Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/70 to-green-700/80" />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-shadow-lg animate-in slide-in-from-bottom-8 duration-1000">
            🎓 {language === 'en' ? 'Admissions' : 'Inscriptions'} 🎓
          </h1>
          <p className="text-xl lg:text-2xl mb-8 text-green-100 animate-in slide-in-from-bottom-6 duration-1000 delay-300">
            {language === 'en' 
              ? 'Join the KHMS family and give your child a foundation for life. Experience excellence in Christian education!'
              : 'Rejoignez la famille KHMS et donnez à votre enfant une base solide pour la vie. Vivez l\'excellence dans l\'éducation chrétienne!'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom-4 duration-1000 delay-500">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 transform hover:scale-105 transition-all duration-300">
              <p className="text-green-100 font-semibold">
                ✨ {language === 'en' ? 'Now Enrolling' : 'Inscriptions Ouvertes'} ✨
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 transform hover:scale-105 transition-all duration-300">
              <p className="text-green-100 font-semibold">
                👶 {language === 'en' ? 'Ages 3-15' : 'Âges 3-15'} 👦
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('admissionProcess')}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionSteps.map((step, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {step.icon}
                  </div>
                  <div className="mb-3">
                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {t('requirements')}
              </h2>
              <div className="space-y-4">
                {requirements.map((req, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{req}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Age Requirements:</h3>
                <ul className="text-blue-800 space-y-1">
                  <li>• Preschool: 3-5 years</li>
                  <li>• Primary: 6-11 years</li>
                  <li>• Junior High: 12-15 years</li>
                </ul>
              </div>
            </div>
            
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-green-600">
                    Fee Structure
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b">
                      <span>Preschool (Annual)</span>
                      <span className="font-semibold">Contact Office</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span>Primary (Annual)</span>
                      <span className="font-semibold">Contact Office</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span>Junior High (Annual)</span>
                      <span className="font-semibold">Contact Office</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span>Application Fee</span>
                      <span className="font-semibold">50,000 CFA</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                    <p className="text-yellow-800 text-sm">
                      <DollarSign className="w-4 h-4 inline mr-1" />
                      Payment plans and scholarships available. Contact admissions for details.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('applyOnline')}
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">Application Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="studentName">Student Full Name *</Label>
                    <Input
                      id="studentName"
                      value={formData.studentName}
                      onChange={(e) => handleInputChange('studentName', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="gender">Gender *</Label>
                    <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="gradeLevel">Grade Level *</Label>
                    <Select value={formData.gradeLevel} onValueChange={(value) => handleInputChange('gradeLevel', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select grade level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="preschool">Preschool</SelectItem>
                        <SelectItem value="primary1">Primary 1</SelectItem>
                        <SelectItem value="primary2">Primary 2</SelectItem>
                        <SelectItem value="primary3">Primary 3</SelectItem>
                        <SelectItem value="primary4">Primary 4</SelectItem>
                        <SelectItem value="primary5">Primary 5</SelectItem>
                        <SelectItem value="primary6">Primary 6</SelectItem>
                        <SelectItem value="jhs1">JHS 1</SelectItem>
                        <SelectItem value="jhs2">JHS 2</SelectItem>
                        <SelectItem value="jhs3">JHS 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="parentName">Parent/Guardian Name *</Label>
                    <Input
                      id="parentName"
                      value={formData.parentName}
                      onChange={(e) => handleInputChange('parentName', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="previousSchool">Previous School</Label>
                    <Input
                      id="previousSchool"
                      value={formData.previousSchool}
                      onChange={(e) => handleInputChange('previousSchool', e.target.value)}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="address">Home Address *</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="specialNeeds">Special Needs or Requirements</Label>
                  <Textarea
                    id="specialNeeds"
                    value={formData.specialNeeds}
                    onChange={(e) => handleInputChange('specialNeeds', e.target.value)}
                    placeholder="Please describe any special needs, medical conditions, or learning requirements..."
                  />
                </div>
                
                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Submit Application
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <Accordion type="single" collapsible className="space-y-4">
            {faqData.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-lg">
                <AccordionTrigger className="px-6 hover:no-underline">
                  {language === 'en' ? faq.question : faq.questionFr}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  {language === 'en' ? faq.answer : faq.answerFr}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}