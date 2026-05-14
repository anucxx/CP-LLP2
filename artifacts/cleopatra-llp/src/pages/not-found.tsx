import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const { lang } = useLanguage();
  return (
    <div className="min-h-screen bg-[#0A1628] flex items-center justify-center pt-20">
      <div className="text-center px-4">
        <div className="text-[#B8860B] text-9xl font-bold mb-4">404</div>
        <h1 className="text-white text-3xl font-bold mb-4">
          {lang === "en" ? "Page Not Found" : "Seite nicht gefunden"}
        </h1>
        <p className="text-white/60 mb-8">
          {lang === "en"
            ? "The page you are looking for does not exist."
            : "Die gesuchte Seite existiert nicht."}
        </p>
        <Link
          href="/"
          className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white px-8 py-3 rounded font-semibold transition-colors inline-block"
        >
          {lang === "en" ? "Back to Home" : "Zur Startseite"}
        </Link>
      </div>
    </div>
  );
}
