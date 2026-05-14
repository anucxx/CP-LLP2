import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, MapPin, Calendar, Droplets, Construction } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

type Category = "all" | "sewage" | "roads";

const projects = [
  {
    id: 1,
    category: "sewage" as const,
    en: {
      title: "Paderborn Municipal Treatment Plant",
      client: "City of Paderborn",
      desc: "Complete design, construction, and commissioning of a state-of-the-art biological treatment facility serving 180,000 residents.",
      metric: "450,000 L/day capacity",
    },
    de: {
      title: "Kläranlage der Stadt Paderborn",
      client: "Stadt Paderborn",
      desc: "Vollständige Planung, Bau und Inbetriebnahme einer hochmodernen biologischen Kläranlage für 180.000 Einwohner.",
      metric: "450.000 L/Tag Kapazität",
    },
    location: "Paderborn, NRW",
    duration: "18 Months",
    color: "#1a2a4a",
    accentColor: "#3B82F6",
  },
  {
    id: 2,
    category: "roads" as const,
    en: {
      title: "A33 Highway Expansion Project",
      client: "NRW Transport Ministry",
      desc: "Expansion of the A33 Autobahn by 42 km including 3 new interchanges, noise barriers, and sustainable drainage systems.",
      metric: "42 km completed",
    },
    de: {
      title: "A33-Autobahnausbauprojekt",
      client: "NRW-Verkehrsministerium",
      desc: "Ausbau der A33 um 42 km einschließlich 3 neuer Anschlussstellen, Lärmschutzwände und nachhaltige Entwässerungssysteme.",
      metric: "42 km fertiggestellt",
    },
    location: "North Rhine-Westphalia",
    duration: "36 Months",
    color: "#1a2e1a",
    accentColor: "#B8860B",
  },
  {
    id: 3,
    category: "sewage" as const,
    en: {
      title: "Bielefeld Water Reclamation Facility",
      client: "Bielefeld Water Authority",
      desc: "Advanced MBR-based water reclamation plant with 92% recycling rate, biogas energy generation, and zero liquid discharge.",
      metric: "92% water recycled",
    },
    de: {
      title: "Wasserwiedergewinnungsanlage Bielefeld",
      client: "Wasserwerk Bielefeld",
      desc: "Fortschrittliche MBR-basierte Wasserwiedergewinnungsanlage mit 92% Recyclingrate, Biogas-Energieerzeugung und null Flüssigabfluss.",
      metric: "92% Wasser recycelt",
    },
    location: "Bielefeld, NRW",
    duration: "24 Months",
    color: "#0f2a28",
    accentColor: "#4CAF50",
  },
  {
    id: 4,
    category: "roads" as const,
    en: {
      title: "Detmold Urban Road Renewal",
      client: "City of Detmold",
      desc: "Complete renewal of 15 km of urban road network including cycle paths, smart traffic systems, and sustainable drainage.",
      metric: "15 km renewed",
    },
    de: {
      title: "Stadterneuerung Straßennetz Detmold",
      client: "Stadt Detmold",
      desc: "Vollständige Erneuerung von 15 km des städtischen Straßennetzes mit Radwegen, intelligenten Verkehrssystemen und nachhaltiger Entwässerung.",
      metric: "15 km erneuert",
    },
    location: "Detmold, NRW",
    duration: "12 Months",
    color: "#2a1a10",
    accentColor: "#B8860B",
  },
  {
    id: 5,
    category: "sewage" as const,
    en: {
      title: "Münster Regional Treatment Network",
      client: "Münster Regional Authority",
      desc: "Multi-site sewage treatment network connecting 8 municipalities, treating 1 million liters per day with shared infrastructure.",
      metric: "1M L/day treated",
    },
    de: {
      title: "Regionales Kläranlagennetz Münster",
      client: "Regionalverband Münster",
      desc: "Mehrstufiges Abwasserbehandlungsnetz, das 8 Gemeinden verbindet und täglich 1 Million Liter mit gemeinsamer Infrastruktur behandelt.",
      metric: "1M L/Tag behandelt",
    },
    location: "Münster, NRW",
    duration: "30 Months",
    color: "#1a2040",
    accentColor: "#3B82F6",
  },
  {
    id: 6,
    category: "roads" as const,
    en: {
      title: "Rhine Bridge Rehabilitation",
      client: "Federal Waterways Authority",
      desc: "Structural rehabilitation of a 650-meter Rhine crossing including seismic upgrades, surface renewal, and traffic management during works.",
      metric: "650 m span rehabilitated",
    },
    de: {
      title: "Rheinbrücken-Sanierung",
      client: "Wasserstraßen-Bundesamt",
      desc: "Bauliche Sanierung einer 650-Meter-Rheinüberquerung einschließlich Erdbebensicherung, Oberflächenerneuerung und Verkehrsmanagement während der Arbeiten.",
      metric: "650 m Spanne saniert",
    },
    location: "Rhine Valley",
    duration: "20 Months",
    color: "#1a2040",
    accentColor: "#B8860B",
  },
  {
    id: 7,
    category: "sewage" as const,
    en: {
      title: "Gütersloh Industrial Wastewater Plant",
      client: "Gütersloh Industrial Park",
      desc: "Custom industrial wastewater treatment facility designed for mixed industrial effluent from food processing and manufacturing operations.",
      metric: "200,000 L/day industrial",
    },
    de: {
      title: "Industrielle Abwasseranlage Gütersloh",
      client: "Gütersloh Industriepark",
      desc: "Individuelle industrielle Abwasserbehandlungsanlage für gemischte Industrieabwässer aus Lebensmittelverarbeitung und Fertigung.",
      metric: "200.000 L/Tag industrial",
    },
    location: "Gütersloh, NRW",
    duration: "15 Months",
    color: "#0f1f30",
    accentColor: "#4CAF50",
  },
  {
    id: 8,
    category: "roads" as const,
    en: {
      title: "Lippe Cycle Route Infrastructure",
      client: "Lippe Regional Council",
      desc: "120 km of dedicated cycle infrastructure connecting 12 municipalities, with eco-bridges, rest areas, and smart wayfinding systems.",
      metric: "120 km cycle route",
    },
    de: {
      title: "Lippe Radrouten-Infrastruktur",
      client: "Regionalrat Lippe",
      desc: "120 km dedizierter Radinfrastruktur, die 12 Gemeinden mit Ökobrücken, Rastplätzen und intelligenten Wegweisersystemen verbindet.",
      metric: "120 km Radroute",
    },
    location: "Lippe Region, NRW",
    duration: "22 Months",
    color: "#1a2e1a",
    accentColor: "#4CAF50",
  },
];

export default function ProjectsPage() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<Category>("all");

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="pt-20">
      <section className="bg-[#0A1628] py-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest mb-3">Our Work</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5">{t("projects.title")}</h1>
            <p className="text-white/60 max-w-xl text-lg">{t("projects.subtitle")}</p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-white border-b border-gray-100 sticky top-[64px] lg:top-[80px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 py-4 overflow-x-auto">
            {(["all", "sewage", "roads"] as Category[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  filter === cat
                    ? "bg-[#0A1628] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat === "sewage" && <Droplets className="w-4 h-4" />}
                {cat === "roads" && <Construction className="w-4 h-4" />}
                {t(`projects.filter.${cat}`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="popLayout">
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => {
                const content = lang === "en" ? project.en : project.de;
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                  >
                    {/* Visual header */}
                    <div
                      className="h-40 flex items-center justify-center relative"
                      style={{ backgroundColor: project.color }}
                    >
                      <div className="text-center">
                        <div className="text-5xl font-extrabold opacity-10 text-white">{project.id.toString().padStart(2, "0")}</div>
                      </div>
                      <span
                        className="absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded"
                        style={{ backgroundColor: project.accentColor + "33", color: project.accentColor }}
                      >
                        {t(`projects.filter.${project.category}`)}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-[#0A1628] font-bold text-lg mb-2">{content.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-4">{content.desc}</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-500">
                          <MapPin className="w-4 h-4 text-[#B8860B]" />
                          {project.location}
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <Calendar className="w-4 h-4 text-[#B8860B]" />
                          {t("projects.duration")}: {project.duration}
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-[#4CAF50]" />
                          <span className="text-[#1B5E20] font-semibold">{content.metric}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
