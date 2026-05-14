import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = { show: { transition: { staggerChildren: 0.08 } } };

const sections = {
  en: [
    {
      title: "1. Data Controller",
      content: "Cleopatra LLP, Bahnhofstraße 42, 33102 Paderborn, Germany is responsible for the processing of your personal data. Email: datenschutz@cleopatra-llp.de | Phone: +49 (0) 5251 123 456",
    },
    {
      title: "2. Data We Collect",
      content: "We collect information you provide directly to us, including: name, email address, phone number, company name, and message content when you submit our contact form. We also collect technical information such as IP addresses, browser types, and page visit data through standard server logs and analytics tools.",
    },
    {
      title: "3. Legal Basis for Processing",
      content: "We process your data based on: (a) your consent (Art. 6(1)(a) GDPR) when you submit our contact form; (b) our legitimate interests (Art. 6(1)(f) GDPR) in operating and improving our website; (c) compliance with legal obligations (Art. 6(1)(c) GDPR).",
    },
    {
      title: "4. Use of Your Data",
      content: "We use your personal data to: respond to your inquiries and provide requested services; send you relevant project information and updates (with your consent); improve our website and services; comply with legal obligations; manage our contractual relationships.",
    },
    {
      title: "5. Data Retention",
      content: "We retain personal data only as long as necessary for the purposes described in this policy or as required by law. Contact form submissions are retained for 2 years. Financial and contractual data is retained for 10 years as required by German commercial law.",
    },
    {
      title: "6. Data Sharing",
      content: "We do not sell your personal data. We may share data with: service providers who assist in our operations (bound by data processing agreements); legal authorities when required by law; business partners with your explicit consent.",
    },
    {
      title: "7. Your Rights",
      content: "Under GDPR, you have the right to: access your personal data (Art. 15); rectify inaccurate data (Art. 16); erasure of your data under certain circumstances (Art. 17); restriction of processing (Art. 18); data portability (Art. 20); object to processing (Art. 21); withdraw consent at any time. To exercise these rights, contact: datenschutz@cleopatra-llp.de",
    },
    {
      title: "8. Cookies",
      content: "Our website uses technically necessary cookies that are essential for the website to function. We do not use tracking cookies or third-party advertising cookies without your explicit consent. You can configure your browser to refuse cookies; however, this may affect the functionality of our website.",
    },
    {
      title: "9. Third-Party Services",
      content: "Our website uses Google Maps to display our office location. When you interact with the map, Google may collect data in accordance with Google's Privacy Policy. We have no control over Google's data processing activities.",
    },
    {
      title: "10. Changes to This Policy",
      content: "We may update this privacy policy from time to time. The updated version will be indicated by the 'Last Updated' date at the top of this page. We encourage you to review this policy periodically.",
    },
    {
      title: "11. Contact & Complaints",
      content: "For privacy-related questions, contact our Data Protection Officer at: datenschutz@cleopatra-llp.de. You also have the right to lodge a complaint with the German supervisory authority: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW).",
    },
  ],
  de: [
    {
      title: "1. Verantwortlicher",
      content: "Cleopatra LLP, Bahnhofstraße 42, 33102 Paderborn, Deutschland ist für die Verarbeitung Ihrer personenbezogenen Daten verantwortlich. E-Mail: datenschutz@cleopatra-llp.de | Telefon: +49 (0) 5251 123 456",
    },
    {
      title: "2. Daten, die wir erheben",
      content: "Wir erheben Informationen, die Sie uns direkt mitteilen, darunter: Name, E-Mail-Adresse, Telefonnummer, Unternehmensname und Nachrichteninhalt, wenn Sie unser Kontaktformular ausfüllen. Wir erheben auch technische Informationen wie IP-Adressen, Browsertypen und Seitenbesuchsdaten über standardmäßige Serverprotokolle und Analysetools.",
    },
    {
      title: "3. Rechtsgrundlage für die Verarbeitung",
      content: "Wir verarbeiten Ihre Daten auf Basis von: (a) Ihrer Einwilligung (Art. 6(1)(a) DSGVO), wenn Sie unser Kontaktformular absenden; (b) unserer berechtigten Interessen (Art. 6(1)(f) DSGVO) am Betrieb und der Verbesserung unserer Website; (c) der Erfüllung rechtlicher Verpflichtungen (Art. 6(1)(c) DSGVO).",
    },
    {
      title: "4. Verwendung Ihrer Daten",
      content: "Wir verwenden Ihre personenbezogenen Daten, um: auf Ihre Anfragen zu antworten und angeforderte Dienste zu erbringen; Ihnen relevante Projektinformationen und Updates zu senden (mit Ihrer Einwilligung); unsere Website und Dienste zu verbessern; rechtliche Verpflichtungen zu erfüllen; unsere Vertragsbeziehungen zu verwalten.",
    },
    {
      title: "5. Datenspeicherung",
      content: "Wir speichern personenbezogene Daten nur so lange, wie es für die in dieser Richtlinie beschriebenen Zwecke erforderlich ist oder gesetzlich vorgeschrieben. Kontaktformular-Einsendungen werden 2 Jahre aufbewahrt. Finanz- und Vertragsdaten werden gemäß deutschem Handelsrecht 10 Jahre aufbewahrt.",
    },
    {
      title: "6. Datenweitergabe",
      content: "Wir verkaufen Ihre personenbezogenen Daten nicht. Wir können Daten weitergeben an: Dienstleister, die uns bei unserem Betrieb unterstützen (gebunden durch Datenverarbeitungsvereinbarungen); Behörden, wenn gesetzlich erforderlich; Geschäftspartner mit Ihrer ausdrücklichen Einwilligung.",
    },
    {
      title: "7. Ihre Rechte",
      content: "Gemäß DSGVO haben Sie das Recht auf: Auskunft über Ihre personenbezogenen Daten (Art. 15); Berichtigung unrichtiger Daten (Art. 16); Löschung Ihrer Daten unter bestimmten Umständen (Art. 17); Einschränkung der Verarbeitung (Art. 18); Datenübertragbarkeit (Art. 20); Widerspruch gegen die Verarbeitung (Art. 21); Widerruf der Einwilligung jederzeit. Zur Ausübung dieser Rechte kontaktieren Sie: datenschutz@cleopatra-llp.de",
    },
    {
      title: "8. Cookies",
      content: "Unsere Website verwendet technisch notwendige Cookies, die für das Funktionieren der Website unerlässlich sind. Wir verwenden keine Tracking-Cookies oder Werbe-Cookies von Drittanbietern ohne Ihre ausdrückliche Einwilligung. Sie können Ihren Browser so konfigurieren, dass Cookies abgelehnt werden; dies kann jedoch die Funktionalität unserer Website beeinträchtigen.",
    },
    {
      title: "9. Drittanbieter-Dienste",
      content: "Unsere Website verwendet Google Maps, um unseren Bürostandort anzuzeigen. Wenn Sie mit der Karte interagieren, kann Google Daten gemäß der Datenschutzrichtlinie von Google erheben. Wir haben keine Kontrolle über die Datenverarbeitungsaktivitäten von Google.",
    },
    {
      title: "10. Änderungen dieser Richtlinie",
      content: "Wir können diese Datenschutzrichtlinie von Zeit zu Zeit aktualisieren. Die aktualisierte Version wird durch das 'Zuletzt aktualisiert'-Datum oben auf dieser Seite angezeigt. Wir empfehlen Ihnen, diese Richtlinie regelmäßig zu überprüfen.",
    },
    {
      title: "11. Kontakt & Beschwerden",
      content: "Für datenschutzbezogene Fragen wenden Sie sich an unseren Datenschutzbeauftragten: datenschutz@cleopatra-llp.de. Sie haben auch das Recht, eine Beschwerde bei der deutschen Aufsichtsbehörde einzureichen: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW).",
    },
  ],
};

export default function PrivacyPage() {
  const { t, lang } = useLanguage();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-16 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest mb-3">Legal</motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl font-extrabold text-white mb-3">{t("privacy.title")}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/60">{t("privacy.lastUpdated")}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="space-y-8">
            <motion.p variants={fadeUp} className="text-gray-600 leading-relaxed border-l-4 border-[#1B5E20] pl-5">
              {lang === "en"
                ? "Cleopatra LLP is committed to protecting your personal data and complying with the General Data Protection Regulation (GDPR) and applicable German data protection laws. This policy explains how we collect, use, and protect your data."
                : "Cleopatra LLP verpflichtet sich zum Schutz Ihrer personenbezogenen Daten und zur Einhaltung der Datenschutz-Grundverordnung (DSGVO) und des anwendbaren deutschen Datenschutzrechts. Diese Richtlinie erläutert, wie wir Ihre Daten erheben, verwenden und schützen."}
            </motion.p>
            {sections[lang].map((section) => (
              <motion.div key={section.title} variants={fadeUp}>
                <h2 className="text-lg font-bold text-[#0A1628] mb-3">{section.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">{section.content}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
