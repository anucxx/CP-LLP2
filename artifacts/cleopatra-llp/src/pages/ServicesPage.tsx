import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Droplets, Construction, Leaf, BarChart3, Check } from "lucide-react";
import { Link } from "wouter";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const sewageFeatures = {
  en: ["Biological Treatment Systems", "Membrane Bioreactor (MBR) Filtration", "Sludge Management & Biogas Recovery", "Custom Municipal Treatment Plants", "Nutrient Removal (N & P)", "Tertiary Polishing & UV Disinfection"],
  de: ["Biologische Behandlungssysteme", "Membranbioreaktorfiltration (MBR)", "Schlammmanagement & Biogas-Rückgewinnung", "Individuelle kommunale Kläranlagen", "Nährstoffentfernung (N & P)", "Tertiäre Aufbereitung & UV-Desinfektion"],
};

const roadFeatures = {
  en: ["Asphalt & Bituminous Paving", "Reinforced Concrete Roads", "Bridge Design & Construction", "Highway Maintenance Programs", "Urban Road Development", "Traffic Safety Engineering"],
  de: ["Asphalt- & Bitumenpflasterung", "Stahlbetonstraßen", "Brückendesign & -bau", "Autobahnwartungsprogramme", "Städtische Straßenentwicklung", "Verkehrssicherheitstechnik"],
};

const envFeatures = {
  en: ["Carbon Footprint Assessment", "Ecosystem Impact Studies", "Green Infrastructure Design", "Environmental Compliance", "Renewable Energy Integration", "Biodiversity Planning"],
  de: ["CO₂-Fußabdruck-Bewertung", "Ökosystemfolgestudien", "Grüne Infrastrukturplanung", "Umweltkonformität", "Integration erneuerbarer Energien", "Biodiversitätsplanung"],
};

const consultingFeatures = {
  en: ["Feasibility Studies", "Project Management", "Regulatory Compliance", "Technical Due Diligence", "Cost-Benefit Analysis", "Stakeholder Management"],
  de: ["Machbarkeitsstudien", "Projektmanagement", "Regulatorische Compliance", "Technische Sorgfaltspflicht", "Kosten-Nutzen-Analyse", "Stakeholder-Management"],
};

export default function ServicesPage() {
  const { t, lang } = useLanguage();

  const services = [
    {
      icon: Droplets,
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-400",
      accent: "#3B82F6",
      titleKey: "services.sewage",
      descKey: "services.sewage.desc",
      features: sewageFeatures[lang],
      dark: true,
    },
    {
      icon: Construction,
      iconBg: "bg-[#B8860B]/10",
      iconColor: "text-[#B8860B]",
      accent: "#B8860B",
      titleKey: "services.roads",
      descKey: "services.roads.desc",
      features: roadFeatures[lang],
      dark: false,
    },
    {
      icon: Leaf,
      iconBg: "bg-green-500/10",
      iconColor: "text-[#4CAF50]",
      accent: "#4CAF50",
      titleKey: "services.env",
      descKey: "services.env.desc",
      features: envFeatures[lang],
      dark: true,
    },
    {
      icon: BarChart3,
      iconBg: "bg-purple-500/10",
      iconColor: "text-purple-400",
      accent: "#A855F7",
      titleKey: "services.consulting",
      descKey: "services.consulting.desc",
      features: consultingFeatures[lang],
      dark: false,
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest mb-3">
              What We Offer
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-white mb-5">
              {t("services.title")}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 max-w-xl mx-auto text-lg">
              {t("services.subtitle")}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Service Cards */}
      <div>
        {services.map((svc, i) => {
          const Icon = svc.icon;
          const bg = i % 2 === 0 ? "bg-white" : "bg-[#F8F6F1]";
          return (
            <section key={svc.titleKey} className={`py-20 ${bg}`}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
                  <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
                    <motion.div variants={fadeUp} className={`w-14 h-14 ${svc.iconBg} rounded-xl flex items-center justify-center mb-6`}>
                      <Icon className={`w-7 h-7 ${svc.iconColor}`} />
                    </motion.div>
                    <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-[#0A1628] mb-4">
                      {t(svc.titleKey)}
                    </motion.h2>
                    <motion.p variants={fadeUp} className="text-gray-500 leading-relaxed mb-8">
                      {t(svc.descKey)}
                    </motion.p>
                    <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {svc.features.map((feat) => (
                        <motion.div key={feat} variants={fadeUp} className="flex items-center gap-2.5">
                          <Check className="w-4 h-4 flex-shrink-0" style={{ color: svc.accent }} />
                          <span className="text-gray-600 text-sm">{feat}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                    <motion.div variants={fadeUp} className="mt-8">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-white px-6 py-3 rounded font-semibold transition-colors"
                        style={{ backgroundColor: svc.accent }}
                      >
                        {lang === "en" ? "Request a Quote" : "Angebot anfragen"}
                      </Link>
                    </motion.div>
                  </motion.div>

                  {/* Visual */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="rounded-2xl overflow-hidden h-72 lg:h-96 flex items-center justify-center"
                    style={{ backgroundColor: "#0A1628" }}
                  >
                    <div className="text-center px-8">
                      <Icon className={`w-24 h-24 ${svc.iconColor} mx-auto mb-4 opacity-40`} />
                      <div className="text-white/30 text-sm uppercase tracking-widest">{t(svc.titleKey)}</div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
