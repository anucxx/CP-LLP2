import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Handshake, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const partners = [
  { name: "TÜV Rheinland", sector: { en: "Quality Assurance", de: "Qualitätssicherung" }, color: "#EF4444" },
  { name: "Siemens Smart Infrastructure", sector: { en: "Technology", de: "Technologie" }, color: "#3B82F6" },
  { name: "AECOM", sector: { en: "Engineering Consulting", de: "Ingenieurberatung" }, color: "#6366F1" },
  { name: "SUEZ Water Technologies", sector: { en: "Water Treatment", de: "Wasseraufbereitung" }, color: "#06B6D4" },
  { name: "Bitunova GmbH", sector: { en: "Road Materials", de: "Straßenmaterialien" }, color: "#B8860B" },
  { name: "Bilfinger SE", sector: { en: "Industrial Services", de: "Industriedienstleistungen" }, color: "#10B981" },
  { name: "European Investment Bank", sector: { en: "Finance", de: "Finanzen" }, color: "#1B5E20" },
  { name: "DWA — German Water Association", sector: { en: "Industry Body", de: "Branchenverband" }, color: "#7C3AED" },
];

export default function PartnersPage() {
  const { t, lang } = useLanguage();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest mb-3">Collaborations</motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-white mb-5">{t("partners.title")}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 max-w-xl text-lg">{t("partners.subtitle")}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {partners.map((p) => (
              <motion.div
                key={p.name}
                variants={fadeUp}
                className="bg-[#F8F6F1] rounded-xl p-6 text-center border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg"
                  style={{ backgroundColor: p.color }}
                >
                  {p.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div className="font-bold text-[#0A1628] text-sm mb-1">{p.name}</div>
                <div className="text-xs text-gray-500">{p.sector[lang]}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Become a partner CTA */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp}>
              <Handshake className="w-12 h-12 text-[#B8860B] mx-auto mb-5" />
              <h2 className="text-3xl font-extrabold text-white mb-4">{t("partners.inquiry")}</h2>
              <p className="text-white/60 text-lg mb-8">{t("partners.inquiry.text")}</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#1B5E20] hover:bg-[#2E7D32] text-white px-8 py-4 rounded font-semibold transition-colors"
              >
                {lang === "en" ? "Get In Touch" : "Kontakt aufnehmen"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
