import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'es' | 'en';

interface Translations {
  [key: string]: {
    es: string;
    en: string;
  };
}

export const UI_TRANSLATIONS: Translations = {
  // Top Header
  topStatus: {
    es: 'NOVUX · SOFTWARE, DATOS Y AUTOMATIZACIÓN B2B',
    en: 'NOVUX · B2B SOFTWARE, DATA & AUTOMATION'
  },
  availableGlobal: {
    es: 'DISPONIBLE · BOGOTÁ D.C. & REMOTO GLOBAL',
    en: 'AVAILABLE · BOGOTA & REMOTE GLOBAL'
  },
  linkedinLabel: {
    es: 'LINKEDIN',
    en: 'LINKEDIN'
  },
  whatsappLabel: {
    es: 'WHATSAPP',
    en: 'WHATSAPP'
  },
  whatsappCorporate: {
    es: 'HABLAR POR WHATSAPP',
    en: 'CHAT ON WHATSAPP'
  },

  // Hero Section
  heroTitleBadge: {
    es: 'SOFTWARE A MEDIDA • AUTOMATIZACIÓN DE DATOS • RESULTADOS EN VIVO',
    en: 'CUSTOM SOFTWARE • DATA AUTOMATION • LIVE RESULTS'
  },
  heroDescription: {
    es: 'Ayudamos a empresas y entidades a eliminar trabajo manual, vigilar precios de su mercado y controlar sus operaciones en tiempo real con software hecho a la medida.',
    en: 'We help companies and organizations eliminate manual work, track competitor pricing, and manage field operations in real time with custom software.'
  },
  heroBannerLeft: {
    es: 'SOLUCIONES FUNCIONANDO · CASOS REALES',
    en: 'LIVE SOLUTIONS · REAL CASE STUDIES'
  },
  heroBannerRight: {
    es: 'PRUEBA LAS DEMOS EN VIVO',
    en: 'TRY OUR LIVE DEMOS'
  },

  // Carousel & Cards
  caseBadge: {
    es: 'CASO REAL',
    en: 'CASE STUDY'
  },
  demoActiveBadge: {
    es: '[DEMO EN VIVO ↗]',
    en: '[LIVE DEMO ↗]'
  },
  openAppHover: {
    es: 'VER DEMO ↗',
    en: 'OPEN DEMO ↗'
  },
  caseCounterLabel: {
    es: 'SOLUCIÓN',
    en: 'SOLUTION'
  },
  businessValueTitle: {
    es: 'RESULTADO PARA TU NEGOCIO:',
    en: 'BUSINESS IMPACT:'
  },
  operationalBottleneckTitle: {
    es: 'QUÉ PROBLEMA RESUELVE:',
    en: 'PROBLEM IT SOLVES:'
  },
  provenMetricTitle: {
    es: 'RESULTADO COMPROBADO:',
    en: 'PROVEN RESULT:'
  },
  replicableInfraTitle: {
    es: 'CÓMO LO ADAPTAMOS A TU EMPRESA:',
    en: 'HOW WE ADAPT IT TO YOUR BUSINESS:'
  },
  tryLiveDemoBtn: {
    es: 'VER DEMO EN VIVO ↗',
    en: 'TRY LIVE DEMO ↗'
  },
  requestCustomDevBtn: {
    es: 'QUIERO ESTO PARA MI EMPRESA',
    en: 'I WANT THIS FOR MY COMPANY'
  },
  exploreFullCaseBtn: {
    es: 'VER DETALLE DEL CASO →',
    en: 'VIEW FULL CASE →'
  },

  // R&D Lab Section
  labBanner: {
    es: 'LABORATORIO DE INNOVACIÓN E IA',
    en: 'AI & INNOVATION LAB'
  },
  labTitle: {
    es: 'LABORATORIO E INVESTIGACIÓN',
    en: 'RESEARCH & INNOVATION LAB'
  },
  labDescription: {
    es: 'Exploramos nuevas tecnologías de inteligencia artificial y datos para crear las herramientas del futuro.',
    en: 'We explore new AI and data technologies to build practical tools for tomorrow.'
  },
  labBadge: {
    es: 'PROTOTIPOS, EXPERIMENTOS Y NUEVAS IDEAS EN IA',
    en: 'PROTOTYPES, EXPERIMENTS & APPLIED AI IDEAS'
  },
  exploreLabBtn: {
    es: 'EXPLORAR LABORATORIO',
    en: 'EXPLORE LAB'
  },

  // Engineering Standards & Credentials
  standardsBanner: {
    es: 'RESPALDO Y CERTIFICACIONES INTERNACIONALES',
    en: 'INTERNATIONAL CERTIFICATIONS & CREDENTIALS'
  },
  standardsBadge: {
    es: 'IBM • GOOGLE • ORACLE • COURSERA',
    en: 'IBM • GOOGLE • ORACLE • COURSERA'
  },
  standardsDescription: {
    es: 'Cada proyecto está respaldado por formación certificada en desarrollo, analítica de datos y seguridad de la información bajo estándares internacionales.',
    en: 'Every project is backed by certified training in software development, data analytics, and information security under international standards.'
  },

  // Blog & News Highlights
  newInBlogBadge: {
    es: 'ARTÍCULO DESTACADO',
    en: 'FEATURED ARTICLE'
  },
  readEntryBtn: {
    es: 'Leer Artículo',
    en: 'Read Article'
  },
  newInNewsBadge: {
    es: 'NOVEDADES EN TECNOLOGÍA E IA',
    en: 'LATEST IN TECH & AI'
  },
  exploreNewsBtn: {
    es: 'Ver Noticias',
    en: 'Explore News'
  },
  newsSectionBtn: {
    es: 'Noticias de Tecnología',
    en: 'Tech News'
  },
  blogSectionBtn: {
    es: 'Artículos y Guías',
    en: 'Articles & Guides'
  },

  // Footer
  footerRights: {
    es: 'Gustavo De La Rosa · NOVUX. Todos los derechos reservados.',
    en: 'Gustavo De La Rosa · NOVUX. All rights reserved.'
  },
  footerLocation: {
    es: 'Software a Medida & Datos • Bogotá D.C. & Remoto Global',
    en: 'Custom Software & Data • Bogota & Remote Global'
  },

  // Floating CV Button & Resume Modal
  cvTooltip: {
    es: 'Hoja de Vida · Gustavo De La Rosa',
    en: 'Resume / CV · Gustavo De La Rosa'
  },
  authorBadge: {
    es: 'FUNDADOR & DESARROLLADOR PRINCIPAL',
    en: 'FOUNDER & LEAD DEVELOPER'
  },
  modalCadenceTitle: {
    es: 'RESUMEN DE EXPERIENCIA Y CAPACIDAD DE ENTREGA',
    en: 'EXPERIENCE SUMMARY & DELIVERY CAPACITY'
  },
  modalCompetenciesTitle: {
    es: 'LO QUE APORTO A TU EQUIPO (RESULTADOS COMPROBADOS)',
    en: 'WHAT I BRING TO YOUR TEAM (PROVEN RESULTS)'
  },
  modalStackTitle: {
    es: 'HERRAMIENTAS Y TECNOLOGÍAS QUE DOMINO',
    en: 'CORE TOOLS & TECHNOLOGIES'
  },
  tabSkills: {
    es: '1. PERFIL Y RESUMEN',
    en: '1. PROFILE & SUMMARY'
  },
  tabProjects: {
    es: '2. PROYECTOS REALES',
    en: '2. REAL PROJECTS'
  },
  tabExperience: {
    es: '3. EXPERIENCIA LABORAL',
    en: '3. WORK EXPERIENCE'
  },
  tabCertifications: {
    es: '4. FORMACIÓN (+920H)',
    en: '4. CERTIFICATIONS (+920H)'
  },
  tabValuation: {
    es: '5. IMPACTO Y CONTACTO',
    en: '5. IMPACT & CONTACT'
  },

  // Service Detail Navigation
  backToHome: {
    es: 'VOLVER AL INICIO',
    en: 'BACK TO HOME'
  },
  flagshipArchitecture: {
    es: 'SOLUCIÓN REAL DESARROLLADA POR NOVUX',
    en: 'LIVE SOLUTION BUILT BY NOVUX'
  },
  keyMetricProduction: {
    es: 'RESULTADO COMPROBADO EN OPERACIÓN REAL:',
    en: 'PROVEN RESULT IN LIVE OPERATION:'
  }
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: keyof typeof UI_TRANSLATIONS) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('novux_preferred_lang');
      if (saved === 'es' || saved === 'en') return saved;
      // Auto-detect browser language if non-Spanish
      const browserLang = navigator.language.slice(0, 2).toLowerCase();
      return browserLang === 'es' ? 'es' : 'en';
    } catch {
      return 'es';
    }
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('novux_preferred_lang', newLang);
      document.documentElement.lang = newLang;
    } catch {
      // ignore
    }
  };

  const toggleLang = () => {
    setLang(lang === 'es' ? 'en' : 'es');
  };

  useEffect(() => {
    try {
      document.documentElement.lang = lang;
    } catch {
      // ignore
    }
  }, [lang]);

  const t = (key: keyof typeof UI_TRANSLATIONS): string => {
    const item = UI_TRANSLATIONS[key];
    if (!item) return String(key);
    return item[lang] || item['es'] || String(key);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
