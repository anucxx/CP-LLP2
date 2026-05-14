import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Phone, MapPin, Linkedin, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0A1628] text-white">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#1B5E20] rounded flex items-center justify-center">
                <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
                  <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="white" strokeWidth="2" fill="none"/>
                  <path d="M16 12L20 14.5V19.5L16 22L12 19.5V14.5L16 12Z" fill="white"/>
                </svg>
              </div>
              <div>
                <span className="text-white font-bold text-xl tracking-wider">CLEOPATRA</span>
                <span className="text-[#B8860B] font-bold text-xl tracking-wider"> LLP</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-6">
              {t("footer.tagline")}
            </p>
            <div className="space-y-2.5 text-sm text-white/60">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#B8860B] flex-shrink-0" />
                <span>Paderborn, Germany</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B8860B] flex-shrink-0" />
                <a href="mailto:info@cleopatra-llp.de" className="hover:text-white transition-colors">
                  info@cleopatra-llp.de
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B8860B] flex-shrink-0" />
                <span>+49 (0) 5251 123 456</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-[#1B5E20] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-[#1B5E20] transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-[#1B5E20] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#B8860B] font-semibold text-sm uppercase tracking-widest mb-5">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/", key: "nav.home" },
                { href: "/about", key: "nav.about" },
                { href: "/services", key: "nav.services" },
                { href: "/projects", key: "nav.projects" },
                { href: "/team", key: "nav.team" },
                { href: "/careers", key: "nav.careers" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[#B8860B] font-semibold text-sm uppercase tracking-widest mb-5">
              {t("footer.legal")}
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/privacy", key: "nav.privacy" },
                { href: "/certifications", key: "nav.certifications" },
                { href: "/partners", key: "nav.partners" },
                { href: "/reviews", key: "nav.reviews" },
                { href: "/contact", key: "nav.contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Certifications */}
            <div className="mt-6">
              <div className="flex flex-wrap gap-2">
                {["ISO 9001", "ISO 14001", "ISO 45001"].map((cert) => (
                  <span
                    key={cert}
                    className="bg-[#1B5E20]/30 border border-[#1B5E20]/50 text-[#4CAF50] text-xs px-2.5 py-1 rounded font-medium"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/40 text-sm">{t("footer.rights")}</p>
            <div className="flex items-center gap-2">
              <span className="text-white/40 text-xs">Made with</span>
              <span className="text-[#1B5E20]">♥</span>
              <span className="text-white/40 text-xs">in Paderborn, Germany</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
