import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const ceo = {
  name: "Dr. Alexander Müller",
  role: { en: "Chief Executive Officer", de: "Geschäftsführer" },
  quote: {
    en: "At Cleopatra LLP, we believe that great infrastructure is the foundation of thriving communities. For over two decades, we have combined German engineering precision with a genuine commitment to environmental stewardship — because the infrastructure we build today shapes the world our children will inherit tomorrow.",
    de: "Bei Cleopatra LLP glauben wir, dass großartige Infrastruktur das Fundament prosperierender Gemeinschaften ist. Seit über zwei Jahrzehnten verbinden wir deutsche Ingenieursgenauigkeit mit echtem Umweltengagement — denn die Infrastruktur, die wir heute bauen, gestaltet die Welt, die unsere Kinder morgen erben werden.",
  },
  initials: "AM",
};

const team = [
  { name: "Dr. Sabine Koch", role: { en: "Chief Technology Officer", de: "Technologieleiter" }, dept: { en: "Engineering", de: "Ingenieurwesen" }, initials: "SK" },
  { name: "Markus Hoffmann", role: { en: "Head of Road Construction", de: "Leiter Straßenbau" }, dept: { en: "Infrastructure", de: "Infrastruktur" }, initials: "MH" },
  { name: "Dr. Anita Reuter", role: { en: "Director of Environmental Affairs", de: "Direktorin Umweltangelegenheiten" }, dept: { en: "Sustainability", de: "Nachhaltigkeit" }, initials: "AR" },
  { name: "Klaus Bergmann", role: { en: "Head of Sewage Engineering", de: "Leiter Abwassertechnik" }, dept: { en: "Water Treatment", de: "Wasseraufbereitung" }, initials: "KB" },
  { name: "Julia Schneider", role: { en: "Project Management Director", de: "Projektmanagementdirektorin" }, dept: { en: "Operations", de: "Betrieb" }, initials: "JS" },
  { name: "Thomas Weber", role: { en: "Chief Financial Officer", de: "Finanzvorstand" }, dept: { en: "Finance", de: "Finanzen" }, initials: "TW" },
  { name: "Elena Fischer", role: { en: "Head of Business Development", de: "Leiterin Geschäftsentwicklung" }, dept: { en: "Strategy", de: "Strategie" }, initials: "EF" },
  { name: "Hans Bauer", role: { en: "Chief Safety Officer", de: "Sicherheitsbeauftragter" }, dept: { en: "HSE", de: "Arbeitssicherheit" }, initials: "HB" },
  { name: "Petra Zimmermann", role: { en: "Head of Certifications", de: "Leiterin Zertifizierungen" }, dept: { en: "Quality", de: "Qualität" }, initials: "PZ" },
  { name: "Michael Krause", role: { en: "Senior Environmental Engineer", de: "Leitender Umweltingenieur" }, dept: { en: "Sustainability", de: "Nachhaltigkeit" }, initials: "MK" },
];

const avatarColors = [
  "#1B5E20", "#0A1628", "#B8860B", "#3B82F6", "#7C3AED",
  "#1B5E20", "#0A1628", "#B8860B", "#3B82F6", "#7C3AED",
];

export default function TeamPage() {
  const { t, lang } = useLanguage();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest mb-3">Our People</motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-white mb-5">{t("team.title")}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 max-w-xl text-lg">{t("team.subtitle")}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[#0A1628] mb-10 text-center">{t("team.ceo.title")}</motion.h2>
            <motion.div variants={fadeUp} className="bg-[#0A1628] rounded-2xl p-8 lg:p-14 grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
              <div className="flex flex-col items-center text-center">
                <div
                  className="w-32 h-32 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 ring-4 ring-[#B8860B]"
                  style={{ backgroundColor: "#1B5E20" }}
                >
                  {ceo.initials}
                </div>
                <div className="text-white font-bold text-xl">{ceo.name}</div>
                <div className="text-[#B8860B] text-sm mt-1">{ceo.role[lang]}</div>
                <div className="flex items-center gap-3 mt-4">
                  <a href="#" className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-[#1B5E20] transition-colors">
                    <Linkedin className="w-4 h-4 text-white" />
                  </a>
                  <a href="mailto:ceo@cleopatra-llp.de" className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-[#1B5E20] transition-colors">
                    <Mail className="w-4 h-4 text-white" />
                  </a>
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="text-[#B8860B] text-5xl font-serif leading-none mb-4">"</div>
                <p className="text-white/80 text-lg leading-relaxed italic">{ceo.quote[lang]}</p>
                <div className="text-[#B8860B] text-5xl font-serif leading-none text-right mt-2">"</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-[#0A1628] mb-10 text-center">{t("team.expertise")}</motion.h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  variants={fadeUp}
                  className="bg-white rounded-xl p-5 text-center border border-gray-100 hover:shadow-md transition-shadow group"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3 group-hover:scale-105 transition-transform"
                    style={{ backgroundColor: avatarColors[i] }}
                  >
                    {member.initials}
                  </div>
                  <div className="text-[#0A1628] font-semibold text-sm">{member.name}</div>
                  <div className="text-gray-500 text-xs mt-1">{member.role[lang]}</div>
                  <span className="inline-block mt-2 bg-[#F8F6F1] text-[#1B5E20] text-xs px-2.5 py-0.5 rounded border border-[#1B5E20]/20">
                    {member.dept[lang]}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
