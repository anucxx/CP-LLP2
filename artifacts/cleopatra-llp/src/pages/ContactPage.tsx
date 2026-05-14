import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useSubmitContact } from "@workspace/api-client-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const { t, lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const mutation = useSubmitContact();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    setSubmitError(false);
    mutation.mutate(
      {
        data: {
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          company: data.company || null,
          subject: data.subject,
          message: data.message,
          language: lang,
        },
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          reset();
        },
        onError: () => {
          setSubmitError(true);
        },
      }
    );
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="text-[#B8860B] text-sm font-semibold uppercase tracking-widest mb-3">Reach Out</motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-white mb-5">{t("contact.title")}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 max-w-xl text-lg">{t("contact.subtitle")}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Info */}
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="space-y-8">
              <motion.div variants={fadeUp}>
                <h2 className="text-2xl font-extrabold text-[#0A1628] mb-6">{t("contact.office")}</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#B8860B]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5 text-[#B8860B]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0A1628] mb-1">{t("contact.address")}</div>
                      <p className="text-gray-500 text-sm">
                        Cleopatra LLP<br />
                        Bahnhofstraße 42<br />
                        33102 Paderborn<br />
                        Germany
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#1B5E20]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-[#1B5E20]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0A1628] mb-0.5">{t("contact.email.label")}</div>
                      <a href="mailto:info@cleopatra-llp.de" className="text-[#1B5E20] text-sm hover:underline">
                        info@cleopatra-llp.de
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0A1628] mb-0.5">{t("contact.phone.label")}</div>
                      <span className="text-gray-500 text-sm">+49 (0) 5251 123 456</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Google Maps embed */}
              <motion.div variants={fadeUp} className="rounded-xl overflow-hidden border border-gray-100">
                <iframe
                  title="Cleopatra LLP Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d78847.43697437695!2d8.680693!3d51.718904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47ba5a064e0a2a09%3A0xf1b52c47f3d20a0e!2sPaderborn%2C%20Germany!5e0!3m2!1sen!2sde!4v1700000000000!5m2!1sen!2sde"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </motion.div>
            </motion.div>

            {/* Form */}
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="lg:col-span-2">
              <motion.div variants={fadeUp} className="bg-[#F8F6F1] rounded-2xl p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-[#1B5E20] mx-auto mb-5" />
                    <h3 className="text-[#0A1628] font-bold text-2xl mb-3">
                      {lang === "en" ? "Message Sent!" : "Nachricht gesendet!"}
                    </h3>
                    <p className="text-gray-600">{t("contact.success")}</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-[#1B5E20] font-semibold hover:underline text-sm"
                    >
                      {lang === "en" ? "Send another message" : "Weitere Nachricht senden"}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-[#0A1628] mb-2">{t("contact.name")} *</label>
                        <input
                          {...register("name", { required: true })}
                          className={`w-full bg-white border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20] transition ${errors.name ? "border-red-400" : "border-gray-200"}`}
                          placeholder={lang === "en" ? "John Doe" : "Max Mustermann"}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0A1628] mb-2">{t("contact.email")} *</label>
                        <input
                          {...register("email", { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
                          type="email"
                          className={`w-full bg-white border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20] transition ${errors.email ? "border-red-400" : "border-gray-200"}`}
                          placeholder="email@company.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-[#0A1628] mb-2">{t("contact.phone")}</label>
                        <input
                          {...register("phone")}
                          className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20] transition"
                          placeholder="+49 (0) 000 000 000"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0A1628] mb-2">{t("contact.company")}</label>
                        <input
                          {...register("company")}
                          className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20] transition"
                          placeholder={lang === "en" ? "Your Organization" : "Ihre Organisation"}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#0A1628] mb-2">{t("contact.subject")} *</label>
                      <input
                        {...register("subject", { required: true })}
                        className={`w-full bg-white border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20] transition ${errors.subject ? "border-red-400" : "border-gray-200"}`}
                        placeholder={lang === "en" ? "Project Inquiry — Sewage Treatment" : "Projektanfrage — Abwasserbehandlung"}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#0A1628] mb-2">{t("contact.message")} *</label>
                      <textarea
                        {...register("message", { required: true })}
                        rows={6}
                        className={`w-full bg-white border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20] transition resize-none ${errors.message ? "border-red-400" : "border-gray-200"}`}
                        placeholder={lang === "en" ? "Describe your project requirements..." : "Beschreiben Sie Ihre Projektanforderungen..."}
                      />
                    </div>

                    {submitError && (
                      <div className="flex items-center gap-2 text-red-600 text-sm">
                        <AlertCircle className="w-4 h-4" />
                        {t("contact.error")}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={mutation.isPending}
                      className="w-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-semibold py-4 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {mutation.isPending ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          {t("contact.sending")}
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          {t("contact.send")}
                        </>
                      )}
                    </button>
                  </form>
                )}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
