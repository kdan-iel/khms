import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    home: "Home",
    about: "About Us",
    academics: "Academics",
    admissions: "Admissions",
    gallery: "Gallery",
    news: "News & Events",
    contact: "Contact",
    
    // Hero Section
    heroSlogan: "Raising Kingdom Stars",
    heroSubtitle: "Nurturing young minds with Christian values, academic excellence, and moral integrity in the heart of Togo",
    enrollNow: "Enroll Now",
    bookVisit: "Book a Visit",
    
    // Home Page
    whyChoose: "Why Choose KHMS?",
    faithBased: "Faith-Based Education",
    faithBasedDesc: "Christian values integrated into every aspect of learning",
    academicExcellence: "Academic Excellence",
    academicExcellenceDesc: "Rigorous curriculum designed for student success",
    discipline: "Character & Discipline",
    disciplineDesc: "Building strong moral character and self-discipline",
    safety: "Child Safety",
    safetyDesc: "Secure, nurturing environment for all students",
    
    // About Us
    ourVision: "Our Vision",
    visionText: "To raise godly leaders who will impact their generation and beyond through excellence in academics, character, and service.",
    ourMission: "Our Mission",
    missionText: "To provide quality Christian education that develops the whole child - spiritually, academically, socially, and physically.",
    coreValues: "Core Values",
    faith: "Faith",
    integrity: "Integrity",
    excellence: "Excellence",
    service: "Service",
    
    // Academics
    curriculumOverview: "Curriculum Overview",
    preschool: "Preschool (Ages 3-5)",
    primary: "Primary School (Ages 6-11)",
    juniorHigh: "Junior High (Ages 12-15)",
    teachingApproach: "Our Teaching Approach",
    teachingDesc: "We combine Christian values with modern pedagogy and technology to create an engaging learning environment.",
    extracurricular: "Extracurricular Activities",
    
    // Admissions
    admissionProcess: "Admission Process",
    step1: "Inquiry & School Visit",
    step2: "Application Submission",
    step3: "Entrance Assessment",
    step4: "Admission Decision",
    requirements: "Admission Requirements",
    applyOnline: "Apply Online",
    
    // Gallery
    events: "Events",
    sports: "Sports",
    academics_filter: "Academics",
    trips: "Field Trips",
    
    // Contact
    getInTouch: "Get in Touch",
    sendMessage: "Send Message",
    fullName: "Full Name",
    email: "Email Address",
    phone: "Phone Number",
    message: "Message",
    submit: "Submit",
    
    // Footer
    quickLinks: "Quick Links",
    followUs: "Follow Us",
    address: "P.O. Box 123, Lomé, Togo",
    copyright: "© 2024 Kingdom Heritage Model School. All rights reserved."
  },
  fr: {
    // Navigation
    home: "Accueil",
    about: "À Propos",
    academics: "Académiques",
    admissions: "Admissions",
    gallery: "Galerie",
    news: "Actualités",
    contact: "Contact",
    
    // Hero Section
    heroSlogan: "Former des Étoiles du Royaume",
    heroSubtitle: "Nourrir les jeunes esprits avec des valeurs chrétiennes, l'excellence académique et l'intégrité morale au cœur du Togo",
    enrollNow: "Inscrivez-vous",
    bookVisit: "Planifier une Visite",
    
    // Home Page
    whyChoose: "Pourquoi Choisir KHMS?",
    faithBased: "Éducation Basée sur la Foi",
    faithBasedDesc: "Valeurs chrétiennes intégrées dans tous les aspects d'apprentissage",
    academicExcellence: "Excellence Académique",
    academicExcellenceDesc: "Curriculum rigoureux conçu pour le succès des étudiants",
    discipline: "Caractère et Discipline",
    disciplineDesc: "Construire un caractère moral fort et l'autodiscipline",
    safety: "Sécurité des Enfants",
    safetyDesc: "Environnement sécurisé et bienveillant pour tous les étudiants",
    
    // About Us
    ourVision: "Notre Vision",
    visionText: "Former des leaders pieux qui impacteront leur génération et au-delà par l'excellence académique, le caractère et le service.",
    ourMission: "Notre Mission",
    missionText: "Fournir une éducation chrétienne de qualité qui développe l'enfant entier - spirituellement, académiquement, socialement et physiquement.",
    coreValues: "Valeurs Fondamentales",
    faith: "Foi",
    integrity: "Intégrité",
    excellence: "Excellence",
    service: "Service",
    
    // Academics
    curriculumOverview: "Aperçu du Curriculum",
    preschool: "Préscolaire (3-5 ans)",
    primary: "École Primaire (6-11 ans)",
    juniorHigh: "Collège (12-15 ans)",
    teachingApproach: "Notre Approche Pédagogique",
    teachingDesc: "Nous combinons les valeurs chrétiennes avec la pédagogie moderne et la technologie pour créer un environnement d'apprentissage engageant.",
    extracurricular: "Activités Extrascolaires",
    
    // Admissions
    admissionProcess: "Processus d'Admission",
    step1: "Demande et Visite de l'École",
    step2: "Soumission de Candidature",
    step3: "Évaluation d'Entrée",
    step4: "Décision d'Admission",
    requirements: "Exigences d'Admission",
    applyOnline: "Postuler en Ligne",
    
    // Gallery
    events: "Événements",
    sports: "Sports",
    academics_filter: "Académiques",
    trips: "Excursions",
    
    // Contact
    getInTouch: "Contactez-nous",
    sendMessage: "Envoyer un Message",
    fullName: "Nom Complet",
    email: "Adresse Email",
    phone: "Numéro de Téléphone",
    message: "Message",
    submit: "Envoyer",
    
    // Footer
    quickLinks: "Liens Rapides",
    followUs: "Suivez-nous",
    address: "B.P. 123, Lomé, Togo",
    copyright: "© 2024 Kingdom Heritage Model School. Tous droits réservés."
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}