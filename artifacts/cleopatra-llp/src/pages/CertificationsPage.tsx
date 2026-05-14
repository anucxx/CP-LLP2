import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Award, Shield, CheckCircle, Download, Star } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const certifications = [
  {
    name: "ISO 9001:2015",
    en: { title: "Quality Management System", body: "TÜV Rheinland", desc: "Certified for comprehensive quality management across all engineering operations, ensuring consistent delivery excellence." },
    de: { title: "Qualitätsmanagementsystem", body: "TÜV Rheinland", desc: "Zertifiziert für umfassendes Qualitätsmanagement in allen Ingenieurbetrieben, um konsistente Lieferexzellenz sicherzustellen." },
    color: "#3B82F6",
    icon: Award,
  },
  {
    name: "ISO 14001:2015",
    en: { title: "Environmental Management", body: "Deutsche Akkreditierungsstelle", desc: "Certified environmental management system demonstrating our commitment to minimizing environmental impact across all operations." },
    de: { title: "Umweltmanagementsystem", body: "Deutsche Akkreditierungsstelle", desc: "Zertifiziertes Umweltmanagementsystem, das unser Engagement für die Minimierung von Umweltauswirkungen in allen Betrieben demonstriert." },
    color: "#4CAF50",
    icon: Shield,
  },
  {
    name: "ISO 45001:2018",
    en: { title: "Occupational Health & Safety", body: "Bureau Veritas", desc: "International standard for occupational health and safety management, protecting our workforce and partners on every project site." },
    de: { title: "Arbeitsschutz & Sicherheit", body: "Bureau Veritas", desc: "Internationaler Standard für Arbeitsschutz, der unsere Belegschaft und Partner auf jedem Projektstandort schützt." },
    color: "#B8860B",
    icon: CheckCircle,
  },
  {
    name: "DIN EN 1991",
    en: { title: "Eurocode: Actions on Structures", body: "DIN Institute", desc: "Compliance with European structural action standards for road and bridge construction projects across Germany and the EU." },
    de: { title: "Eurocode: Einwirkungen auf Tragwerke", body: "DIN-Institut", desc: "Einhaltung europäischer Strukturstandards für Straßen- und Brückenbauprojekte in Deutschland und der EU." },
    color: "#7C3AED",
    icon: Star,
  },
  {
    name: "EMAS III",
    en: { title: "EU Eco-Management & Audit Scheme", body: "European Commission", desc: "EU's highest voluntary environmental management standard, recognizing our industry-leading sustainability practices." },
    de: { title: "EU-Öko-Management und Audit-Schema", body: "Europäische Kommission", desc: "Höchster freiwilliger Umweltmanagementstandard der EU, der unsere branchenführenden Nachhaltigkeitspraktiken anerkennt." },
    color: "#06B6D4",
    icon: Award,
  },
  {
    name: "SCC P*",
    en: { title: "Safety Certificate Contractors", body: "NQA GmbH", desc: "Safety, health and environment management for personnel and companies in the petroleum industry and chemical sector." },
    de: { title: "Sicherheitszertifikat Auftragnehmer", body: "NQA GmbH", desc: "Sicherheits-, Gesundheits- und Umweltmanagement für Personal und Unternehmen in der Erdölindustrie und im Chemiesektor." },
    color: "#EF4444",
    icon: Shield,
  },
];

const memberships = [
  { en: "German Association for Water, Wastewater and Waste (DWA)", de: "Deutsche Vereinigung für Wasserwirtschaft, Abwasser und Abfall (DWA)" },
  { en: "German Road and Transportation Research Association (FGSV)", de: "Forschungsgesellschaft für Straßen- und Verkehrswesen (FGSV)" },
  { en: "Federal Association of the German Construction Industry (HDB)", de: "Hauptverband der Deutschen Bauindustrie (HDB)" },
  { en: "European Federation of Engineering Consultancy Associations (EFCA)", de: "Europäischer Verband der Ingenieurberatungsverbände (EFCA)" },
];

export default function CertificationsPage() {
  const { t, lang } = useLanguage();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest mb-3">Standards & Quality</motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-white mb-5">{t("cert.title")}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 max-w-xl text-lg">{t("cert.subtitle")}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Certs Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => {
              const Icon = cert.icon;
              const content = lang === "en" ? cert.en : cert.de;
              return (
                <motion.div key={cert.name} variants={fadeUp} className="bg-white border border-gray-100 rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: cert.color + "22" }}>
                      <Icon className="w-6 h-6" style={{ color: cert.color }} />
                    </div>
                    <div>
                      <div className="font-extrabold text-xl text-[#0A1628]">{cert.name}</div>
                      <div className="text-sm" style={{ color: cert.color }}>{content.body}</div>
                    </div>
                  </div>
                  <h3 className="font-bold text-[#0A1628] mb-2">{content.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{content.desc}</p>
                  <button className="flex items-center gap-2 text-sm font-semibold transition-colors hover:underline" style={{ color: cert.color }}>
                    <Download className="w-4 h-4" />
                    {t("cert.download")}
                  </button>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Memberships */}
      <section className="py-16 bg-[#F8F6F1]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center">
            <motion.h2 variants={fadeUp} className="text-2xl font-extrabold text-[#0A1628] mb-10">
              {lang === "en" ? "Industry Memberships" : "Branchenmitgliedschaften"}
            </motion.h2>
            <div className="space-y-3">
              {memberships.map((m, i) => (
                <motion.div key={i} variants={fadeUp} className="bg-white border border-gray-100 rounded-lg px-6 py-4 flex items-center gap-3 text-left">
                  <CheckCircle className="w-5 h-5 text-[#1B5E20] flex-shrink-0" />
                  <span className="text-[#0A1628] font-medium">{m[lang]}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
