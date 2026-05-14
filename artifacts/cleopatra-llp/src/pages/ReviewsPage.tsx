import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const reviews = [
  {
    name: "Dr. Klaus Müller",
    role: { en: "Mayor, City of Paderborn", de: "Bürgermeister, Stadt Paderborn" },
    stars: 5,
    text: {
      en: "Cleopatra LLP delivered our new treatment plant on time and significantly under budget. The quality of work exceeded all our expectations, and the environmental impact has been remarkable. I would not hesitate to recommend them to any municipality.",
      de: "Cleopatra LLP lieferte unsere neue Kläranlage pünktlich und deutlich unter Budget. Die Qualität der Arbeit übertraf alle unsere Erwartungen, und die Umweltauswirkungen waren bemerkenswert. Ich würde sie jeder Gemeinde ohne Zögern empfehlen.",
    },
    project: { en: "Paderborn Municipal Treatment Plant", de: "Kläranlage der Stadt Paderborn" },
  },
  {
    name: "Ingrid Schäfer",
    role: { en: "Director, NRW Infrastructure Authority", de: "Direktorin, NRW-Infrastrukturbehörde" },
    stars: 5,
    text: {
      en: "We have partnered with Cleopatra on three major highway projects. Their engineering precision, safety record, and commitment to sustainability makes them our preferred contractor for all future infrastructure work.",
      de: "Wir haben mit Cleopatra an drei großen Autobahnprojekten zusammengearbeitet. Ihre Ingenieursgenauigkeit, Sicherheitsbilanz und ihr Nachhaltigkeitsengagement machen sie zu unserem bevorzugten Auftragnehmer für alle künftigen Infrastrukturarbeiten.",
    },
    project: { en: "A33 Highway Expansion", de: "A33-Autobahnausbau" },
  },
  {
    name: "Thomas Bergmann",
    role: { en: "CEO, Bergmann Environmental GmbH", de: "Geschäftsführer, Bergmann Umwelt GmbH" },
    stars: 5,
    text: {
      en: "The team at Cleopatra LLP brings both deep technical expertise and a genuine passion for environmental responsibility. They are not just contractors — they are true partners in building sustainable infrastructure.",
      de: "Das Team von Cleopatra LLP bringt sowohl tiefes technisches Fachwissen als auch eine echte Leidenschaft für Umweltverantwortung mit. Sie sind nicht nur Auftragnehmer — sie sind wahre Partner beim Aufbau nachhaltiger Infrastruktur.",
    },
    project: { en: "Bielefeld Water Reclamation", de: "Wasserwiedergewinnung Bielefeld" },
  },
  {
    name: "Maria Steinberg",
    role: { en: "Technical Director, Münster Water Authority", de: "Technische Direktorin, Wasserwerk Münster" },
    stars: 5,
    text: {
      en: "From feasibility study to final handover, Cleopatra's project management was exemplary. They delivered a complex regional water network connecting 8 municipalities — on schedule, to specification, and with zero safety incidents.",
      de: "Von der Machbarkeitsstudie bis zur endgültigen Übergabe war das Projektmanagement von Cleopatra vorbildlich. Sie lieferten ein komplexes regionales Wassernetz, das 8 Gemeinden verbindet — termingerecht, nach Spezifikation und ohne Sicherheitsvorfälle.",
    },
    project: { en: "Münster Regional Network", de: "Regionales Netz Münster" },
  },
  {
    name: "Prof. Dr. Hendrik Voss",
    role: { en: "Head of Civil Engineering, TU Paderborn", de: "Leiter Bauingenieurwesen, TU Paderborn" },
    stars: 5,
    text: {
      en: "I have seen many engineering companies, but Cleopatra LLP stands apart for their integration of sustainability into every technical decision. Their treatment plants are genuine models for the industry.",
      de: "Ich habe viele Ingenieursunternehmen gesehen, aber Cleopatra LLP hebt sich durch die Integration von Nachhaltigkeit in jede technische Entscheidung ab. Ihre Kläranlagen sind echte Vorbilder für die Branche.",
    },
    project: { en: "Research Partnership", de: "Forschungspartnerschaft" },
  },
  {
    name: "Ralf Zimmermann",
    role: { en: "City Engineer, Detmold", de: "Stadtingenieur, Detmold" },
    stars: 5,
    text: {
      en: "The urban road renewal project transformed our city. Cleopatra managed the disruption professionally, kept residents informed, and delivered a result that has significantly improved mobility and safety for 75,000 people.",
      de: "Das Stadterneuerungsprojekt hat unsere Stadt verwandelt. Cleopatra managte die Störungen professionell, hielt die Bewohner informiert und lieferte ein Ergebnis, das die Mobilität und Sicherheit für 75.000 Menschen erheblich verbessert hat.",
    },
    project: { en: "Detmold Road Renewal", de: "Straßenerneuerung Detmold" },
  },
];

export default function ReviewsPage() {
  const { t, lang } = useLanguage();
  const avgRating = 5.0;

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest mb-3">Client Feedback</motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-white mb-5">{t("reviews.title")}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 max-w-xl text-lg">{t("reviews.subtitle")}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Average Rating */}
      <section className="bg-[#B8860B] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-[#0A1628]">
          <div className="text-6xl font-extrabold">{avgRating.toFixed(1)}</div>
          <div>
            <div className="flex gap-1 mb-1">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-[#0A1628]" />)}
            </div>
            <div className="font-semibold">
              {lang === "en" ? "Average Rating · 6 Reviews" : "Durchschnittsbewertung · 6 Bewertungen"}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <motion.div key={review.name} variants={fadeUp} className="bg-white rounded-xl p-7 border border-gray-100 shadow-sm flex flex-col">
                <Quote className="w-8 h-8 text-[#B8860B]/40 mb-4" />
                <p className="text-gray-600 text-sm leading-relaxed italic mb-6 flex-1">
                  "{review.text[lang]}"
                </p>
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: review.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#B8860B] fill-[#B8860B]" />
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#0A1628] rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {review.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <div className="font-bold text-[#0A1628] text-sm">{review.name}</div>
                      <div className="text-gray-500 text-xs">{review.role[lang]}</div>
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-[#1B5E20] font-medium">
                    {lang === "en" ? "Project: " : "Projekt: "}{review.project[lang]}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
