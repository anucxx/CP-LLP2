import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, CheckCircle, Droplets, Construction, Leaf, BarChart3, Star, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.12 } },
};

const services = [
  { icon: Droplets, colorClass: "text-blue-400", bgClass: "bg-blue-400/10", key: "sewage", href: "/services" },
  { icon: Construction, colorClass: "text-[#B8860B]", bgClass: "bg-[#B8860B]/10", key: "roads", href: "/services" },
  { icon: Leaf, colorClass: "text-[#4CAF50]", bgClass: "bg-[#4CAF50]/10", key: "env", href: "/services" },
  { icon: BarChart3, colorClass: "text-purple-400", bgClass: "bg-purple-400/10", key: "consulting", href: "/services" },
];

const projects = [
  {
    title: "Paderborn Municipal Treatment Plant",
    category: "Sewage Treatment",
    metric: "450,000 L/day capacity",
    location: "Paderborn, Germany",
    color: "from-blue-900/80",
    bgColor: "#1a2a4a",
  },
  {
    title: "A33 Highway Expansion",
    category: "Road Building",
    metric: "42 km completed",
    location: "North Rhine-Westphalia",
    color: "from-[#1B3A1B]/80",
    bgColor: "#1a2e1a",
  },
  {
    title: "Bielefeld Water Reclamation",
    category: "Environmental",
    metric: "92% water recycled",
    location: "Bielefeld, Germany",
    color: "from-teal-900/80",
    bgColor: "#0f2a28",
  },
];

const testimonials = [
  {
    name: "Dr. Klaus Müller",
    role: "Mayor, City of Paderborn",
    text: "Cleopatra LLP delivered our new treatment plant on time and significantly under budget. The quality of work exceeded all our expectations, and the environmental impact has been remarkable.",
    stars: 5,
  },
  {
    name: "Ingrid Schäfer",
    role: "Director, NRW Infrastructure Authority",
    text: "We have partnered with Cleopatra on three major highway projects. Their engineering precision and commitment to sustainability makes them our preferred contractor.",
    stars: 5,
  },
  {
    name: "Thomas Bergmann",
    role: "CEO, Bergmann Environmental GmbH",
    text: "The team at Cleopatra LLP brings both deep technical expertise and a genuine passion for environmental responsibility. Outstanding results every time.",
    stars: 5,
  },
];

export default function HomePage() {
  const { t } = useLanguage();
  const [activeProject, setActiveProject] = useState(0);

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center bg-[#0A1628] overflow-hidden pt-20">
        {/* Blueprint grid */}
        <div className="absolute inset-0 blueprint-bg opacity-60" />
        {/* Gradient overlay shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-[#1B5E20]/20 to-transparent" />
          <div className="absolute bottom-0 right-0 w-2/3 h-2/3 bg-gradient-to-tl from-[#B8860B]/10 to-transparent" />
        </div>
        {/* Decorative hexagons */}
        <div className="absolute right-8 top-1/4 opacity-10">
          <svg width="300" height="300" viewBox="0 0 300 300">
            <polygon points="150,30 255,90 255,210 150,270 45,210 45,90" fill="none" stroke="#B8860B" strokeWidth="1"/>
            <polygon points="150,60 225,105 225,195 150,240 75,195 75,105" fill="none" stroke="#1B5E20" strokeWidth="1"/>
            <polygon points="150,90 195,120 195,180 150,210 105,180 105,120" fill="none" stroke="white" strokeWidth="1"/>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-block bg-[#1B5E20]/30 border border-[#1B5E20]/50 text-[#4CAF50] text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded">
                {t("hero.badge")}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
            >
              {t("hero.tagline")}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white px-8 py-4 rounded font-semibold text-base transition-all duration-200 flex items-center gap-2 hover:gap-3"
              >
                {t("hero.cta.contact")}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="border border-white/30 hover:border-white/70 text-white px-8 py-4 rounded font-semibold text-base transition-all duration-200"
              >
                {t("hero.cta.projects")}
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-white/0 via-white/40 to-white/0 animate-pulse" />
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#B8860B] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: t("stats.liters"), label: t("stats.liters.label") },
              { value: t("stats.roads"), label: t("stats.roads.label") },
              { value: t("stats.years"), label: t("stats.years.label") },
              { value: t("stats.projects"), label: t("stats.projects.label") },
            ].map((stat) => (
              <div key={stat.label} className="text-center text-[#0A1628]">
                <div className="font-extrabold text-xl md:text-2xl">{stat.value}</div>
                <div className="text-xs font-medium uppercase tracking-wide opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-[#1B5E20] text-sm font-semibold uppercase tracking-widest">
                What We Do
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0A1628] mt-2 mb-4">
                {t("services.title")}
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">{t("services.subtitle")}</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((svc) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={svc.key}
                    variants={fadeUp}
                    className="group bg-white border border-gray-100 hover:border-[#1B5E20]/30 rounded-xl p-7 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className={`w-12 h-12 ${svc.bgClass} rounded-lg flex items-center justify-center mb-5`}>
                      <Icon className={`w-6 h-6 ${svc.colorClass}`} />
                    </div>
                    <h3 className="text-[#0A1628] font-bold text-lg mb-3">{t(`services.${svc.key}`)}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-5">{t(`services.${svc.key}.desc`)}</p>
                    <Link
                      href={svc.href}
                      className="inline-flex items-center gap-1.5 text-[#1B5E20] text-sm font-semibold hover:gap-2.5 transition-all"
                    >
                      {t("services.learnMore")} <ChevronRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest">
                  Portfolio
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
                  {t("projects.title")}
                </h2>
                <p className="text-white/50 mt-2">{t("projects.subtitle")}</p>
              </div>
              <Link
                href="/projects"
                className="flex items-center gap-2 text-[#B8860B] hover:text-white font-semibold transition-colors shrink-0"
              >
                {t("projects.viewAll")} <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <motion.div
                  key={project.title}
                  variants={fadeUp}
                  onClick={() => setActiveProject(i)}
                  className={`rounded-xl p-7 cursor-pointer transition-all duration-300 border ${
                    activeProject === i
                      ? "border-[#B8860B]/60 shadow-lg shadow-[#B8860B]/10"
                      : "border-white/10 hover:border-white/20"
                  }`}
                  style={{ backgroundColor: project.bgColor }}
                >
                  <span className="inline-block bg-white/10 text-white/70 text-xs px-3 py-1 rounded mb-4">
                    {project.category}
                  </span>
                  <h3 className="text-white font-bold text-xl mb-2">{project.title}</h3>
                  <p className="text-white/50 text-sm mb-4">{project.location}</p>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#4CAF50]" />
                    <span className="text-[#4CAF50] text-sm font-medium">{project.metric}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Ecosystem / Carbon Footprint */}
      <section className="py-20 bg-[#0f1f10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-[#4CAF50] text-sm font-semibold uppercase tracking-widest">
                Environmental Impact
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2 mb-4">
                {t("eco.title")}
              </h2>
              <p className="text-white/50 max-w-xl mx-auto">{t("eco.subtitle")}</p>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { key: "co2", color: "text-green-400", border: "border-green-400/20" },
                { key: "water", color: "text-blue-400", border: "border-blue-400/20" },
                { key: "energy", color: "text-yellow-400", border: "border-yellow-400/20" },
                { key: "bio", color: "text-emerald-400", border: "border-emerald-400/20" },
              ].map((item) => (
                <motion.div
                  key={item.key}
                  variants={fadeUp}
                  className={`bg-white/5 border ${item.border} rounded-xl p-7 text-center`}
                >
                  <div className={`text-4xl md:text-5xl font-extrabold ${item.color} mb-2`}>
                    {t(`eco.${item.key}.value`)}
                  </div>
                  <div className="text-white font-semibold mb-2">{t(`eco.${item.key}.title`)}</div>
                  <p className="text-white/40 text-xs leading-relaxed">{t(`eco.${item.key}.desc`)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-[#1B5E20] text-sm font-semibold uppercase tracking-widest">
                Testimonials
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0A1628] mt-2 mb-4">
                {t("testimonials.title")}
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">{t("testimonials.subtitle")}</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((tm) => (
                <motion.div
                  key={tm.name}
                  variants={fadeUp}
                  className="bg-[#F8F6F1] border border-gray-100 rounded-xl p-7"
                >
                  <div className="flex gap-0.5 mb-5">
                    {Array.from({ length: tm.stars }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#B8860B] fill-[#B8860B]" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                    "{tm.text}"
                  </p>
                  <div className="border-t border-gray-200 pt-5">
                    <div className="font-bold text-[#0A1628]">{tm.name}</div>
                    <div className="text-sm text-gray-500">{tm.role}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-[#1B5E20]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Build a Better Tomorrow?
          </h2>
          <p className="text-white/70 mb-8 text-lg max-w-xl mx-auto">
            Contact our expert team to discuss your infrastructure project and discover how Cleopatra LLP can deliver sustainable excellence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="bg-white text-[#1B5E20] hover:bg-[#F8F6F1] px-8 py-4 rounded font-bold transition-colors"
            >
              {t("hero.cta.contact")}
            </Link>
            <Link
              href="/projects"
              className="border border-white/40 hover:border-white text-white px-8 py-4 rounded font-semibold transition-colors"
            >
              {t("hero.cta.projects")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
