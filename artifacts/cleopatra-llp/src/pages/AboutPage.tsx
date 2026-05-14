import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { CheckCircle, Leaf, Award, Target } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const timeline = [
  { year: "2003", en: "Founded in Paderborn, Germany. First sewage treatment contract awarded.", de: "Gegründet in Paderborn, Deutschland. Erster Abwasserbehandlungsauftrag erteilt." },
  { year: "2007", en: "First major road construction project — 18 km regional highway completed.", de: "Erstes großes Straßenbauprojekt — 18 km Regionalstraße fertiggestellt." },
  { year: "2010", en: "ISO 9001 certification awarded. Expanded team to 120 engineers.", de: "ISO 9001-Zertifizierung erhalten. Team auf 120 Ingenieure erweitert." },
  { year: "2014", en: "Launched environmental engineering division focused on carbon reduction.", de: "Umwelttechniksparte mit Fokus auf CO₂-Reduzierung gegründet." },
  { year: "2017", en: "Partnership with European Infrastructure Fund — expanded to 5 countries.", de: "Partnerschaft mit Europäischem Infrastrukturfonds — auf 5 Länder expandiert." },
  { year: "2020", en: "ISO 14001 and 45001 certifications. 1 million liters/day treatment milestone.", de: "ISO 14001 und 45001-Zertifizierungen. Meilenstein 1 Million Liter/Tag Behandlung." },
  { year: "2024", en: "Celebrating 20+ years — 150+ projects completed, 500+ km roads built.", de: "Feier über 20+ Jahre — 150+ Projekte abgeschlossen, 500+ km Straßen gebaut." },
];

const values = [
  { icon: CheckCircle, color: "text-[#4CAF50]", en: "Engineering Excellence", de: "Ingenieursexzellenz" },
  { icon: Leaf, color: "text-green-400", en: "Environmental Responsibility", de: "Umweltverantwortung" },
  { icon: Award, color: "text-[#B8860B]", en: "Quality Assurance", de: "Qualitätssicherung" },
  { icon: Target, color: "text-blue-400", en: "Precision Delivery", de: "Präzise Lieferung" },
];

export default function AboutPage() {
  const { t, lang } = useLanguage();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-20 blueprint-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B5E20]/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest mb-3">
              Who We Are
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-white mb-5">
              {t("about.title")}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 max-w-2xl text-lg leading-relaxed">
              {t("about.subtitle")}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-gray-600 text-lg leading-relaxed mb-8">
                {t("about.description")}
              </motion.p>
              <motion.div variants={fadeUp}>
                <h3 className="text-[#0A1628] font-bold text-xl mb-3">{t("about.mission")}</h3>
                <p className="text-gray-600 leading-relaxed border-l-4 border-[#1B5E20] pl-5 italic">
                  {t("about.mission.text")}
                </p>
              </motion.div>
            </motion.div>
            <motion.div
              initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}
              className="grid grid-cols-2 gap-4"
            >
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={v.en}
                    variants={fadeUp}
                    className="bg-[#F8F6F1] rounded-xl p-6 border border-gray-100"
                  >
                    <Icon className={`w-7 h-7 ${v.color} mb-3`} />
                    <div className="font-semibold text-[#0A1628]">{lang === "en" ? v.en : v.de}</div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <h2 className="text-3xl font-extrabold text-white mb-3">{t("about.history")}</h2>
              <div className="w-16 h-1 bg-[#B8860B] mx-auto" />
            </motion.div>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10" />
              <div className="space-y-10">
                {timeline.map((item) => (
                  <motion.div key={item.year} variants={fadeUp} className="flex gap-6 pl-14 relative">
                    <div className="absolute left-4 top-1 w-4 h-4 rounded-full bg-[#B8860B] border-2 border-[#0A1628] -translate-x-1/2" />
                    <div>
                      <span className="text-[#B8860B] font-bold text-sm block mb-1">{item.year}</span>
                      <p className="text-white/70 text-sm leading-relaxed">{lang === "en" ? item.en : item.de}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-20 bg-[#0f1f10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center max-w-2xl mx-auto">
            <motion.div variants={fadeUp}>
              <Leaf className="w-12 h-12 text-[#4CAF50] mx-auto mb-5" />
              <h2 className="text-3xl font-extrabold text-white mb-5">{t("about.sustainability")}</h2>
              <p className="text-white/60 text-lg leading-relaxed">{t("about.sustainability.text")}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
