import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { MapPin, Briefcase, Clock, ArrowRight, Users, Target, Leaf } from "lucide-react";
import { Link } from "wouter";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const jobs = [
  {
    en: { title: "Senior Civil Engineer — Sewage Treatment", dept: "Water Engineering", desc: "Lead the design and commissioning of advanced biological treatment facilities for municipal clients across NRW." },
    de: { title: "Senior Bauingenieur — Abwasserbehandlung", dept: "Wassertechnik", desc: "Leitung der Planung und Inbetriebnahme fortschrittlicher biologischer Kläranlagen für kommunale Kunden in NRW." },
    type: { en: "Full-time", de: "Vollzeit" },
    location: "Paderborn, Germany",
    level: "Senior",
    color: "#3B82F6",
  },
  {
    en: { title: "Road Construction Project Manager", dept: "Infrastructure", desc: "Oversee large-scale road and highway construction projects from planning to handover, managing teams of 30+ engineers." },
    de: { title: "Projektleiter Straßenbau", dept: "Infrastruktur", desc: "Überwachung von Straßen- und Autobahnbauprojekten von der Planung bis zur Übergabe, Führung von Teams mit 30+ Ingenieuren." },
    type: { en: "Full-time", de: "Vollzeit" },
    location: "Paderborn / Field",
    level: "Manager",
    color: "#B8860B",
  },
  {
    en: { title: "Environmental Engineer", dept: "Sustainability", desc: "Develop and implement environmental impact assessments, carbon reduction strategies, and ecosystem management plans." },
    de: { title: "Umweltingenieur", dept: "Nachhaltigkeit", desc: "Entwicklung und Umsetzung von Umweltverträglichkeitsprüfungen, CO₂-Reduktionsstrategien und Ökosystemmanagementplänen." },
    type: { en: "Full-time", de: "Vollzeit" },
    location: "Paderborn, Germany",
    level: "Mid-level",
    color: "#4CAF50",
  },
  {
    en: { title: "HSE Coordinator", dept: "Safety", desc: "Coordinate health, safety and environmental compliance across multiple active construction and treatment plant sites." },
    de: { title: "HSE-Koordinator", dept: "Sicherheit", desc: "Koordination von Gesundheits-, Sicherheits- und Umweltkonformität auf mehreren aktiven Bau- und Kläranlagenstandorten." },
    type: { en: "Full-time", de: "Vollzeit" },
    location: "NRW Region",
    level: "Mid-level",
    color: "#EF4444",
  },
  {
    en: { title: "Graduate Engineer — Infrastructure", dept: "Engineering", desc: "Join our graduate program and rotate through road construction, water treatment, and environmental engineering teams." },
    de: { title: "Absolventeningenieur — Infrastruktur", dept: "Ingenieurwesen", desc: "Nehmen Sie an unserem Absolventenprogramm teil und rotieren Sie durch Teams für Straßenbau, Wasseraufbereitung und Umwelttechnik." },
    type: { en: "Full-time", de: "Vollzeit" },
    location: "Paderborn, Germany",
    level: "Graduate",
    color: "#7C3AED",
  },
];

const values = [
  { icon: Users, en: "Collaborative Culture", de: "Kollaborative Kultur" },
  { icon: Target, en: "Purpose-Driven Work", de: "Zielorientierte Arbeit" },
  { icon: Leaf, en: "Sustainability First", de: "Nachhaltigkeit zuerst" },
];

export default function CareersPage() {
  const { t, lang } = useLanguage();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest mb-3">Work With Us</motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-white mb-5">{t("careers.title")}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 max-w-xl text-lg">{t("careers.subtitle")}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-[#0A1628] mb-10 text-center">{t("careers.culture")}</motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <motion.div key={v.en} variants={fadeUp} className="bg-[#F8F6F1] rounded-xl p-8 text-center border border-gray-100">
                    <div className="w-14 h-14 bg-[#1B5E20]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-7 h-7 text-[#1B5E20]" />
                    </div>
                    <h3 className="font-bold text-[#0A1628] text-lg">{lang === "en" ? v.en : v.de}</h3>
                  </motion.div>
                );
              })}
            </div>
            <motion.div variants={fadeUp} className="bg-[#0A1628] rounded-2xl p-8 lg:p-12 text-center max-w-3xl mx-auto">
              <p className="text-white/80 text-lg leading-relaxed italic">
                {lang === "en"
                  ? "At Cleopatra LLP, every engineer is empowered to make a real difference — in the communities we serve, in the environment we protect, and in the infrastructure that will last for generations."
                  : "Bei Cleopatra LLP ist jeder Ingenieur befähigt, einen echten Unterschied zu machen — in den Gemeinschaften, die wir bedienen, in der Umwelt, die wir schützen, und in der Infrastruktur, die für Generationen Bestand haben wird."}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Jobs */}
      <section className="py-20 bg-[#F8F6F1]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-[#0A1628] mb-10 text-center">{t("careers.openings")}</motion.h2>
            <div className="space-y-4">
              {jobs.map((job) => {
                const content = lang === "en" ? job.en : job.de;
                return (
                  <motion.div
                    key={job.en.title}
                    variants={fadeUp}
                    className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-semibold px-2.5 py-1 rounded" style={{ backgroundColor: job.color + "22", color: job.color }}>
                            {content.dept}
                          </span>
                          <span className="text-xs text-gray-400">{job.level}</span>
                        </div>
                        <h3 className="text-[#0A1628] font-bold text-lg mb-1">{content.title}</h3>
                        <p className="text-gray-500 text-sm mb-3">{content.desc}</p>
                        <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5" />
                            {job.type[lang]}
                          </div>
                        </div>
                      </div>
                      <Link
                        href="/contact"
                        className="flex items-center gap-2 px-5 py-3 rounded font-semibold text-sm text-white shrink-0 transition-opacity hover:opacity-90"
                        style={{ backgroundColor: job.color }}
                      >
                        {t("careers.apply")} <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
