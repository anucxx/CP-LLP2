import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Language = "en" | "de";

interface LanguageContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: (k) => k,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.services": "Services",
    "nav.projects": "Projects",
    "nav.team": "Team",
    "nav.certifications": "Certifications",
    "nav.careers": "Careers",
    "nav.reviews": "Reviews",
    "nav.contact": "Contact",
    "nav.partners": "Partners",
    "nav.privacy": "Privacy Policy",
    "nav.cta": "Contact Us",

    // Hero
    "hero.tagline": "Engineering Tomorrow's Infrastructure",
    "hero.subtitle": "Sustainable Sewage Treatment Solutions & High-Quality Road Building Projects",
    "hero.cta.contact": "Contact Us",
    "hero.cta.projects": "View Projects",
    "hero.badge": "ISO Certified · Paderborn, Germany",

    // Stats
    "stats.liters": "1M+ Liters/Day",
    "stats.liters.label": "Wastewater Treated",
    "stats.roads": "500+ km",
    "stats.roads.label": "Roads Built",
    "stats.years": "20+ Years",
    "stats.years.label": "Industry Expertise",
    "stats.projects": "150+",
    "stats.projects.label": "Projects Completed",

    // Services section
    "services.title": "Our Core Services",
    "services.subtitle": "Delivering engineering excellence across two critical infrastructure domains",
    "services.sewage": "Sewage Treatment",
    "services.sewage.desc": "Advanced biological treatment, membrane filtration, sludge management and custom wastewater plants tailored to municipal needs.",
    "services.roads": "Road Building",
    "services.roads.desc": "Asphalt paving, concrete roads, bridge construction, and highway maintenance services built to last generations.",
    "services.env": "Environmental Engineering",
    "services.env.desc": "Ecosystem management, carbon footprint reduction, and sustainable infrastructure design for a greener tomorrow.",
    "services.consulting": "Technical Consulting",
    "services.consulting.desc": "Expert engineering consulting, feasibility studies, regulatory compliance, and project management for complex infrastructure.",
    "services.learnMore": "Learn More",

    // Projects
    "projects.title": "Recent Projects",
    "projects.subtitle": "Delivering measurable impact across Germany and Europe",
    "projects.viewAll": "View All Projects",
    "projects.filter.all": "All",
    "projects.filter.sewage": "Sewage Treatment",
    "projects.filter.roads": "Road Building",
    "projects.client": "Client",
    "projects.duration": "Duration",
    "projects.capacity": "Capacity",

    // Ecosystem
    "eco.title": "Ecosystem Management & Carbon Footprint",
    "eco.subtitle": "Our commitment to environmental responsibility runs through every project we undertake",
    "eco.co2.title": "CO₂ Reduction",
    "eco.co2.value": "45%",
    "eco.co2.desc": "Average carbon reduction in our treatment plant projects vs. conventional methods",
    "eco.water.title": "Water Recycled",
    "eco.water.value": "92%",
    "eco.water.desc": "Of treated water returned to the environment meeting Class A standards",
    "eco.energy.title": "Renewable Energy",
    "eco.energy.value": "60%",
    "eco.energy.desc": "Of our operational facilities powered by renewable sources",
    "eco.bio.title": "Biodiversity Preserved",
    "eco.bio.value": "100+",
    "eco.bio.desc": "Hectares of natural habitat protected across all project sites",

    // Testimonials
    "testimonials.title": "What Our Clients Say",
    "testimonials.subtitle": "Trusted by municipalities and governments across Germany and Europe",

    // About
    "about.title": "About Cleopatra LLP",
    "about.subtitle": "Engineering resilient communities through innovation and environmental responsibility",
    "about.description": "We are Cleopatra LLP, a leading company specializing in sustainable sewage treatment solutions and high-quality road building projects. With years of expertise, we deliver eco-friendly wastewater management systems, advanced treatment plants, and durable infrastructure for roads, highways, and urban developments.",
    "about.mission": "Our Mission",
    "about.mission.text": "To build resilient communities through innovative engineering and environmental responsibility — delivering infrastructure that serves generations.",
    "about.values": "Our Values",
    "about.history": "Our History",
    "about.sustainability": "Sustainability Commitment",
    "about.sustainability.text": "Environmental stewardship is not an afterthought — it is the foundation of every project we design and deliver.",

    // Team
    "team.title": "Our Leadership Team",
    "team.subtitle": "Experienced engineers and environmental specialists dedicated to excellence",
    "team.ceo.title": "Message from our CEO",
    "team.expertise": "Team Expertise",

    // Certifications
    "cert.title": "Certifications & Standards",
    "cert.subtitle": "Our work meets the highest international quality and environmental standards",
    "cert.download": "Download Certificate",

    // Careers
    "careers.title": "Join Our Team",
    "careers.subtitle": "Build the infrastructure of tomorrow with us",
    "careers.openings": "Open Positions",
    "careers.apply": "Apply Now",
    "careers.culture": "Our Culture",
    "careers.location": "Location",
    "careers.type": "Employment Type",

    // Reviews
    "reviews.title": "Client Testimonials",
    "reviews.subtitle": "Building long-term partnerships through exceptional project delivery",

    // Contact
    "contact.title": "Get In Touch",
    "contact.subtitle": "Ready to discuss your infrastructure project? Contact our team.",
    "contact.name": "Full Name",
    "contact.email": "Email Address",
    "contact.phone": "Phone Number",
    "contact.company": "Company / Organization",
    "contact.subject": "Subject",
    "contact.message": "Message",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.success": "Your message has been sent. We will respond within 1-2 business days.",
    "contact.error": "Something went wrong. Please try again.",
    "contact.office": "Our Office",
    "contact.address": "Paderborn, Germany",
    "contact.email.label": "Email",
    "contact.phone.label": "Phone",

    // Partners
    "partners.title": "Our Partners",
    "partners.subtitle": "Working with industry leaders to deliver world-class infrastructure",
    "partners.inquiry": "Become a Partner",
    "partners.inquiry.text": "Interested in partnering with Cleopatra LLP? We are always open to strategic collaborations.",

    // Privacy
    "privacy.title": "Privacy Policy",
    "privacy.subtitle": "How we collect, use, and protect your personal data",
    "privacy.lastUpdated": "Last updated: January 2025",

    // Footer
    "footer.tagline": "Engineering sustainable infrastructure for a better tomorrow.",
    "footer.rights": "© 2025 Cleopatra LLP. All rights reserved.",
    "footer.quickLinks": "Quick Links",
    "footer.contact": "Contact",
    "footer.legal": "Legal",
  },
  de: {
    // Nav
    "nav.home": "Startseite",
    "nav.about": "Über uns",
    "nav.services": "Leistungen",
    "nav.projects": "Projekte",
    "nav.team": "Team",
    "nav.certifications": "Zertifizierungen",
    "nav.careers": "Karriere",
    "nav.reviews": "Bewertungen",
    "nav.contact": "Kontakt",
    "nav.partners": "Partner",
    "nav.privacy": "Datenschutz",
    "nav.cta": "Kontakt aufnehmen",

    // Hero
    "hero.tagline": "Die Infrastruktur von morgen gestalten",
    "hero.subtitle": "Nachhaltige Abwasserbehandlungslösungen & Hochqualitative Straßenbauprojekte",
    "hero.cta.contact": "Kontakt aufnehmen",
    "hero.cta.projects": "Projekte ansehen",
    "hero.badge": "ISO-Zertifiziert · Paderborn, Deutschland",

    // Stats
    "stats.liters": "1M+ Liter/Tag",
    "stats.liters.label": "Behandeltes Abwasser",
    "stats.roads": "500+ km",
    "stats.roads.label": "Gebaute Straßen",
    "stats.years": "20+ Jahre",
    "stats.years.label": "Branchenerfahrung",
    "stats.projects": "150+",
    "stats.projects.label": "Abgeschlossene Projekte",

    // Services section
    "services.title": "Unsere Kernleistungen",
    "services.subtitle": "Ingenieursexzellenz in zwei kritischen Infrastrukturbereichen",
    "services.sewage": "Abwasserbehandlung",
    "services.sewage.desc": "Fortschrittliche biologische Behandlung, Membranfiltration, Schlammmanagemant und individuelle Kläranlagen für kommunale Bedürfnisse.",
    "services.roads": "Straßenbau",
    "services.roads.desc": "Asphaltierung, Betonstraßen, Brückenbau und Autobahnwartungsdienstleistungen für generationenlange Beständigkeit.",
    "services.env": "Umwelttechnik",
    "services.env.desc": "Ökosystemmanagement, CO₂-Fußabdruck-Reduzierung und nachhaltiges Infrastrukturdesign für eine grünere Zukunft.",
    "services.consulting": "Technische Beratung",
    "services.consulting.desc": "Expertenberatung, Machbarkeitsstudien, regulatorische Compliance und Projektmanagement für komplexe Infrastruktur.",
    "services.learnMore": "Mehr erfahren",

    // Projects
    "projects.title": "Aktuelle Projekte",
    "projects.subtitle": "Messbaren Einfluss in Deutschland und Europa erzielen",
    "projects.viewAll": "Alle Projekte ansehen",
    "projects.filter.all": "Alle",
    "projects.filter.sewage": "Abwasserbehandlung",
    "projects.filter.roads": "Straßenbau",
    "projects.client": "Auftraggeber",
    "projects.duration": "Laufzeit",
    "projects.capacity": "Kapazität",

    // Ecosystem
    "eco.title": "Ökosystemmanagement & CO₂-Fußabdruck",
    "eco.subtitle": "Unser Engagement für Umweltverantwortung durchzieht jedes Projekt",
    "eco.co2.title": "CO₂-Reduktion",
    "eco.co2.value": "45%",
    "eco.co2.desc": "Durchschnittliche Kohlenstoffreduktion gegenüber herkömmlichen Methoden",
    "eco.water.title": "Wasserrecycling",
    "eco.water.value": "92%",
    "eco.water.desc": "Des behandelten Wassers wird nach Klasse-A-Standards der Umwelt zurückgegeben",
    "eco.energy.title": "Erneuerbare Energien",
    "eco.energy.value": "60%",
    "eco.energy.desc": "Unserer Betriebsanlagen werden mit erneuerbaren Energiequellen betrieben",
    "eco.bio.title": "Biodiversität erhalten",
    "eco.bio.value": "100+",
    "eco.bio.desc": "Hektar natürlicher Lebensraum auf allen Projektstandorten geschützt",

    // Testimonials
    "testimonials.title": "Was unsere Kunden sagen",
    "testimonials.subtitle": "Vertraut von Gemeinden und Behörden in Deutschland und Europa",

    // About
    "about.title": "Über Cleopatra LLP",
    "about.subtitle": "Widerstandsfähige Gemeinschaften durch Innovation und Umweltverantwortung aufbauen",
    "about.description": "Wir sind Cleopatra LLP, ein führendes Unternehmen, das auf nachhaltige Abwasserbehandlungslösungen und hochwertige Straßenbauprojekte spezialisiert ist. Mit langjähriger Expertise liefern wir umweltfreundliche Abwassermanagementsysteme, fortschrittliche Kläranlagen und langlebige Infrastruktur für Straßen, Autobahnen und Stadtentwicklungen.",
    "about.mission": "Unsere Mission",
    "about.mission.text": "Widerstandsfähige Gemeinschaften durch innovative Technik und Umweltverantwortung aufzubauen — Infrastruktur zu liefern, die Generationen dient.",
    "about.values": "Unsere Werte",
    "about.history": "Unsere Geschichte",
    "about.sustainability": "Nachhaltigkeitsverpflichtung",
    "about.sustainability.text": "Umweltschutz ist kein Nachgedanke — er ist die Grundlage jedes Projekts, das wir entwerfen und realisieren.",

    // Team
    "team.title": "Unser Führungsteam",
    "team.subtitle": "Erfahrene Ingenieure und Umweltspezialisten, die Exzellenz anstreben",
    "team.ceo.title": "Nachricht von unserem CEO",
    "team.expertise": "Teamkompetenz",

    // Certifications
    "cert.title": "Zertifizierungen & Standards",
    "cert.subtitle": "Unsere Arbeit erfüllt höchste internationale Qualitäts- und Umweltstandards",
    "cert.download": "Zertifikat herunterladen",

    // Careers
    "careers.title": "Werden Sie Teil unseres Teams",
    "careers.subtitle": "Bauen Sie mit uns die Infrastruktur von morgen",
    "careers.openings": "Offene Stellen",
    "careers.apply": "Jetzt bewerben",
    "careers.culture": "Unsere Kultur",
    "careers.location": "Standort",
    "careers.type": "Beschäftigungsart",

    // Reviews
    "reviews.title": "Kundenstimmen",
    "reviews.subtitle": "Langfristige Partnerschaften durch hervorragende Projektrealisierung aufbauen",

    // Contact
    "contact.title": "Kontakt aufnehmen",
    "contact.subtitle": "Möchten Sie Ihr Infrastrukturprojekt besprechen? Kontaktieren Sie unser Team.",
    "contact.name": "Vollständiger Name",
    "contact.email": "E-Mail-Adresse",
    "contact.phone": "Telefonnummer",
    "contact.company": "Unternehmen / Organisation",
    "contact.subject": "Betreff",
    "contact.message": "Nachricht",
    "contact.send": "Nachricht senden",
    "contact.sending": "Wird gesendet...",
    "contact.success": "Ihre Nachricht wurde gesendet. Wir antworten innerhalb von 1-2 Werktagen.",
    "contact.error": "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    "contact.office": "Unser Büro",
    "contact.address": "Paderborn, Deutschland",
    "contact.email.label": "E-Mail",
    "contact.phone.label": "Telefon",

    // Partners
    "partners.title": "Unsere Partner",
    "partners.subtitle": "Zusammenarbeit mit Branchenführern für erstklassige Infrastruktur",
    "partners.inquiry": "Partner werden",
    "partners.inquiry.text": "Interesse an einer Partnerschaft mit Cleopatra LLP? Wir sind stets offen für strategische Kooperationen.",

    // Privacy
    "privacy.title": "Datenschutzerklärung",
    "privacy.subtitle": "Wie wir Ihre personenbezogenen Daten erheben, verwenden und schützen",
    "privacy.lastUpdated": "Zuletzt aktualisiert: Januar 2025",

    // Footer
    "footer.tagline": "Nachhaltige Infrastruktur für eine bessere Zukunft entwickeln.",
    "footer.rights": "© 2025 Cleopatra LLP. Alle Rechte vorbehalten.",
    "footer.quickLinks": "Schnelllinks",
    "footer.contact": "Kontakt",
    "footer.legal": "Rechtliches",
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem("cleopatra-lang");
      if (saved === "en" || saved === "de") return saved;
    } catch {}
    return "en";
  });

  useEffect(() => {
    try {
      localStorage.setItem("cleopatra-lang", lang);
    } catch {}
  }, [lang]);

  const setLang = (l: Language) => setLangState(l);

  const t = (key: string): string => {
    return translations[lang][key] ?? translations["en"][key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
