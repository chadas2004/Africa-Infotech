import React, { createContext, useContext, useState, useEffect } from 'react';

export type Lang = 'fr' | 'en';

const translations = {
  fr: {
    nav: {
      home: 'Accueil',
      services: 'Services',
      portfolio: 'Réalisations',
      team: 'Équipe',
      about: 'À Propos',
      contact: 'Contact',
      quote: 'Demander un Devis',
    },
    hero: {
      badge: 'Innovation Technologique pour l\'Afrique',
      title: 'Propulsez votre',
      titleHighlight: 'transformation digitale',
      subtitle: 'Africa Infotech Innovation vous accompagne avec des solutions IT B2B de haut niveau : Cybersécurité, Cloud, Développement Web et Infrastructure Réseau.',
      cta1: 'Découvrir nos services',
      cta2: 'Demander un devis',
      stat1: 'Projets Livrés',
      stat2: 'Clients Satisfaits',
      stat3: 'Experts IT',
      stat4: 'Années d\'Expérience',
    },
    services: {
      title: 'Nos Services',
      subtitle: 'Des solutions technologiques complètes pour accélérer votre croissance',
      learnMore: 'En savoir plus',
    },
    portfolio: {
      title: 'Nos Réalisations',
      subtitle: 'Des projets concrets qui démontrent notre expertise',
      viewProject: 'Voir le projet',
      client: 'Client',
      technologies: 'Technologies',
      allProjects: 'Tous les projets',
      backToList: '← Retour aux réalisations',
    },
    team: {
      title: 'Notre Équipe',
      subtitle: 'Des experts passionnés par la technologie et l\'innovation',
    },
    about: {
      title: 'À Propos de Nous',
      subtitle: 'Notre mission est de démocratiser l\'accès aux technologies de pointe en Afrique',
      mission: 'Notre Mission',
      vision: 'Notre Vision',
      values: 'Nos Valeurs',
      missionText: 'Fournir des solutions IT innovantes et accessibles qui permettent aux entreprises africaines de compétir à l\'échelle mondiale.',
      visionText: 'Être le partenaire technologique de référence en Afrique francophone et au-delà.',
      value1: 'Excellence',
      value2: 'Innovation',
      value3: 'Intégrité',
      value4: 'Impact',
    },
    contact: {
      title: 'Contactez-Nous',
      subtitle: 'Notre équipe est prête à vous accompagner dans vos projets',
      name: 'Nom complet',
      email: 'Adresse email',
      company: 'Entreprise',
      phone: 'Téléphone',
      message: 'Message',
      subject: 'Sujet',
      send: 'Envoyer le message',
      sending: 'Envoi en cours...',
      success: 'Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.',
      error: 'Une erreur s\'est produite. Veuillez réessayer.',
      address: 'Adresse',
      emailLabel: 'Email',
      phoneLabel: 'Téléphone',
    },
    quote: {
      title: 'Demande de Devis',
      subtitle: 'Décrivez votre projet et recevez une proposition personnalisée',
      service: 'Service souhaité',
      budget: 'Budget estimé',
      deadline: 'Délai souhaité',
      projectDesc: 'Description du projet',
      submit: 'Soumettre la demande',
      success: 'Votre demande a été reçue ! Notre équipe vous contactera sous 24h.',
    },
    footer: {
      tagline: 'Votre partenaire technologique en Afrique',
      rights: 'Tous droits réservés.',
      links: 'Liens Rapides',
      services: 'Services',
      legal: 'Légal',
      privacy: 'Politique de Confidentialité',
      terms: 'Conditions d\'utilisation',
    },
    whatsapp: {
      title: 'Contacter via WhatsApp',
      subtitle: 'Choisissez un numéro :',
      tech1: 'Support Technique',
      tech2: 'Commercial & Projets',
    },
    admin: {
      login: 'Connexion Admin',
      username: 'Nom d\'utilisateur',
      password: 'Mot de passe',
      loginBtn: 'Se connecter',
      dashboard: 'Tableau de Bord',
      services: 'Services',
      projects: 'Projets',
      team: 'Équipe',
      messages: 'Messages',
      quotes: 'Devis',
      add: 'Ajouter',
      edit: 'Modifier',
      delete: 'Supprimer',
      save: 'Enregistrer',
      cancel: 'Annuler',
      logout: 'Déconnexion',
      totalMessages: 'Messages Reçus',
      totalQuotes: 'Demandes de Devis',
      totalProjects: 'Projets Actifs',
      totalTeam: 'Membres Équipe',
    },
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      portfolio: 'Portfolio',
      team: 'Team',
      about: 'About',
      contact: 'Contact',
      quote: 'Get a Quote',
    },
    hero: {
      badge: 'Technology Innovation for Africa',
      title: 'Power your',
      titleHighlight: 'digital transformation',
      subtitle: 'Africa Infotech Innovation supports you with high-level B2B IT solutions: Cybersecurity, Cloud, Web Development and Network Infrastructure.',
      cta1: 'Discover our services',
      cta2: 'Request a quote',
      stat1: 'Projects Delivered',
      stat2: 'Satisfied Clients',
      stat3: 'IT Experts',
      stat4: 'Years of Experience',
    },
    services: {
      title: 'Our Services',
      subtitle: 'Comprehensive technology solutions to accelerate your growth',
      learnMore: 'Learn more',
    },
    portfolio: {
      title: 'Our Portfolio',
      subtitle: 'Real projects demonstrating our expertise',
      viewProject: 'View project',
      client: 'Client',
      technologies: 'Technologies',
      allProjects: 'All projects',
      backToList: '← Back to portfolio',
    },
    team: {
      title: 'Our Team',
      subtitle: 'Experts passionate about technology and innovation',
    },
    about: {
      title: 'About Us',
      subtitle: 'Our mission is to democratize access to cutting-edge technologies in Africa',
      mission: 'Our Mission',
      vision: 'Our Vision',
      values: 'Our Values',
      missionText: 'Provide innovative and accessible IT solutions that enable African businesses to compete on a global scale.',
      visionText: 'Be the reference technology partner in French-speaking Africa and beyond.',
      value1: 'Excellence',
      value2: 'Innovation',
      value3: 'Integrity',
      value4: 'Impact',
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Our team is ready to support you in your projects',
      name: 'Full name',
      email: 'Email address',
      company: 'Company',
      phone: 'Phone',
      message: 'Message',
      subject: 'Subject',
      send: 'Send message',
      sending: 'Sending...',
      success: 'Message sent successfully! We will reply as soon as possible.',
      error: 'An error occurred. Please try again.',
      address: 'Address',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
    },
    quote: {
      title: 'Quote Request',
      subtitle: 'Describe your project and receive a personalized proposal',
      service: 'Desired service',
      budget: 'Estimated budget',
      deadline: 'Desired deadline',
      projectDesc: 'Project description',
      submit: 'Submit request',
      success: 'Your request has been received! Our team will contact you within 24 hours.',
    },
    footer: {
      tagline: 'Your technology partner in Africa',
      rights: 'All rights reserved.',
      links: 'Quick Links',
      services: 'Services',
      legal: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
    },
    whatsapp: {
      title: 'Contact via WhatsApp',
      subtitle: 'Choose a number:',
      tech1: 'Technical Support',
      tech2: 'Sales & Projects',
    },
    admin: {
      login: 'Admin Login',
      username: 'Username',
      password: 'Password',
      loginBtn: 'Sign in',
      dashboard: 'Dashboard',
      services: 'Services',
      projects: 'Projects',
      team: 'Team',
      messages: 'Messages',
      quotes: 'Quotes',
      add: 'Add',
      edit: 'Edit',
      delete: 'Delete',
      save: 'Save',
      cancel: 'Cancel',
      logout: 'Logout',
      totalMessages: 'Messages Received',
      totalQuotes: 'Quote Requests',
      totalProjects: 'Active Projects',
      totalTeam: 'Team Members',
    },
  },
};

type TranslationKeys = typeof translations.fr;

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: TranslationKeys;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang');
    return (saved as Lang) || 'fr';
  });

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem('lang', newLang);
    document.documentElement.lang = newLang;
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};
