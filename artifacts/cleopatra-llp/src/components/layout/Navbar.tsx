import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { useLanguage, type Language } from "@/contexts/LanguageContext";

const navLinks = [
  { href: "/", key: "nav.home" },
  { href: "/about", key: "nav.about" },
  { href: "/services", key: "nav.services" },
  { href: "/projects", key: "nav.projects" },
  { href: "/team", key: "nav.team" },
  { href: "/certifications", key: "nav.certifications" },
  { href: "/careers", key: "nav.careers" },
  { href: "/reviews", key: "nav.reviews" },
  { href: "/contact", key: "nav.contact" },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location]);

  const mainLinks = navLinks.slice(0, 6);
  const moreLinks = navLinks.slice(6);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A1628] shadow-2xl"
          : "bg-[#0A1628]/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 bg-[#1B5E20] rounded flex items-center justify-center">
              <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5">
                <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="white" strokeWidth="2" fill="none"/>
                <path d="M16 8L24 12V20L16 24L8 20V12L16 8Z" fill="white" fillOpacity="0.3"/>
                <path d="M16 12L20 14.5V19.5L16 22L12 19.5V14.5L16 12Z" fill="white"/>
              </svg>
            </div>
            <div>
              <span className="text-white font-bold text-lg tracking-wider">CLEOPATRA</span>
              <span className="text-[#B8860B] font-bold text-lg tracking-wider"> LLP</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded transition-colors ${
                  location === link.href
                    ? "text-[#B8860B] bg-white/10"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {t(link.key)}
              </Link>
            ))}
            {/* More dropdown */}
            <div className="relative">
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors"
              >
                {lang === "en" ? "More" : "Mehr"}
                <ChevronDown className={`w-4 h-4 transition-transform ${moreOpen ? "rotate-180" : ""}`} />
              </button>
              {moreOpen && (
                <div className="absolute right-0 top-full mt-1 bg-[#0A1628] border border-white/10 rounded shadow-xl min-w-[160px]">
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      {t(link.key)}
                    </Link>
                  ))}
                  <Link
                    href="/partners"
                    className="block px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {t("nav.partners")}
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right side: language + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language switcher */}
            <div className="flex items-center gap-1 bg-white/10 rounded p-1">
              <button
                onClick={() => setLang("de" as Language)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                  lang === "de" ? "bg-white text-[#0A1628]" : "text-white/70 hover:text-white"
                }`}
                title="Deutsch"
              >
                <span className="text-base">🇩🇪</span>
                <span>DE</span>
              </button>
              <button
                onClick={() => setLang("en" as Language)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                  lang === "en" ? "bg-white text-[#0A1628]" : "text-white/70 hover:text-white"
                }`}
                title="English"
              >
                <span className="text-base">🇬🇧</span>
                <span>EN</span>
              </button>
            </div>

            <Link
              href="/contact"
              className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white px-5 py-2.5 rounded text-sm font-semibold transition-colors"
            >
              {t("nav.cta")}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0A1628] border-t border-white/10">
          <div className="px-4 py-3 space-y-1">
            {[...navLinks, { href: "/partners", key: "nav.partners" }, { href: "/privacy", key: "nav.privacy" }].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                  location === link.href
                    ? "text-[#B8860B] bg-white/10"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {t(link.key)}
              </Link>
            ))}
            <div className="pt-3 pb-1 flex items-center gap-3">
              <div className="flex items-center gap-1 bg-white/10 rounded p-1">
                <button
                  onClick={() => setLang("de" as Language)}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                    lang === "de" ? "bg-white text-[#0A1628]" : "text-white/70"
                  }`}
                >
                  <span>🇩🇪</span> DE
                </button>
                <button
                  onClick={() => setLang("en" as Language)}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                    lang === "en" ? "bg-white text-[#0A1628]" : "text-white/70"
                  }`}
                >
                  <span>🇬🇧</span> EN
                </button>
              </div>
              <Link
                href="/contact"
                className="flex-1 bg-[#1B5E20] text-white px-4 py-2.5 rounded text-sm font-semibold text-center"
              >
                {t("nav.cta")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
