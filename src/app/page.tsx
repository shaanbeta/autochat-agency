"use client";

import { useState, useEffect, useRef } from "react";

const translations = {
  en: {
    nav_cta: "Get Started",
    badge: "🤖 AI-Powered Customer Service for Local Businesses",
    hero_h1_1: "Never Miss a",
    hero_h1_2: "Customer",
    hero_h1_3: "Again",
    hero_sub: "We build a custom AI chatbot for your business that answers customer questions 24/7 — while you sleep, eat, and live your life.",
    hero_cta: "Get Your AI Chatbot — $197",
    hero_note: "One-time fee. No monthly charges. Live in 48 hours.",
    problem_h2_1: "Your customers have questions at",
    problem_h2_2: "2am.",
    problem_sub: "You're asleep. They don't get an answer. So they go to your competitor.",
    pain: [
      { emoji: "📞", text: "Missed calls after hours mean lost sales" },
      { emoji: "❓", text: "Unanswered questions kill customer trust" },
      { emoji: "😤", text: "Slow responses send buyers elsewhere" },
    ],
    how_h2: "How It Works",
    how_sub: "Three steps. 48 hours. Done.",
    steps: [
      { step: "01", title: "We Learn Your Business", desc: "You fill out a short form about your business — hours, services, FAQs, pricing. Takes 10 minutes." },
      { step: "02", title: "We Build Your Chatbot", desc: "We train a custom AI on your business info. It learns everything your customers might ask." },
      { step: "03", title: "You Go Live in 48hrs", desc: "We install it on your website and Facebook page. Your AI starts answering customers immediately." },
    ],
    included_h2: "Everything Included",
    features: [
      "✅ 24/7 AI auto-responses — never miss a question",
      "✅ Answers your FAQs instantly and accurately",
      "✅ Helps customers book appointments",
      "✅ Works on your website AND Facebook page",
      "✅ Live and running within 48 hours",
      "✅ One-time fee — zero monthly charges ever",
      "✅ Custom-trained on YOUR business",
      "✅ Handles unlimited conversations simultaneously",
    ],
    pricing_h2: "Simple Pricing",
    pricing_sub: "No subscriptions. No surprises.",
    pricing_label: "One-Time Setup",
    pricing_note: "Pay once. Yours forever.",
    pricing_items: [
      "Custom AI chatbot for your business",
      "Installed on website + Facebook",
      "Live within 48 hours",
      "No monthly fees — ever",
      "Unlimited customer conversations",
    ],
    pricing_cta: "Get Your AI Chatbot Now",
    pricing_secure: "Secure checkout. Instant confirmation.",
    faq_h2: "Common Questions",
    faqs: [
      { q: "Do I need to be technical to use this?", a: "Not at all. We handle everything — setup, installation, and configuration. You just fill out a short form about your business and we do the rest." },
      { q: "What kinds of businesses is this for?", a: "Any local business with customers who ask questions — restaurants, salons, barbershops, gyms, dental offices, real estate agents, contractors, and more." },
      { q: "Is there really no monthly fee?", a: "Yes. You pay $197 once and the chatbot is yours. We believe in straightforward pricing — no surprises, no subscriptions." },
      { q: "What if I want changes after it's live?", a: "Email us at clawzbotz@gmail.com and we'll update your chatbot's information. Small updates are always free." },
    ],
    final_h2: "Ready to stop missing customers?",
    final_sub: "Join local businesses that never sleep on customer questions.",
    final_cta: "Get Started — $197",
    tagline: "Your business, always on.",
  },
  es: {
    nav_cta: "Comenzar",
    badge: "🤖 Servicio al Cliente con IA para Negocios Locales",
    hero_h1_1: "Nunca Pierdas un",
    hero_h1_2: "Cliente",
    hero_h1_3: "Otra Vez",
    hero_sub: "Creamos un chatbot de IA personalizado para tu negocio que responde preguntas de clientes 24/7 — mientras duermes, comes y vives tu vida.",
    hero_cta: "Obtén Tu Chatbot de IA — $197",
    hero_note: "Pago único. Sin cargos mensuales. En línea en 48 horas.",
    problem_h2_1: "Tus clientes tienen preguntas a las",
    problem_h2_2: "2am.",
    problem_sub: "Estás dormido. No obtienen respuesta. Entonces van con tu competencia.",
    pain: [
      { emoji: "📞", text: "Las llamadas perdidas después de horas significan ventas perdidas" },
      { emoji: "❓", text: "Las preguntas sin respuesta destruyen la confianza del cliente" },
      { emoji: "😤", text: "Las respuestas lentas envían compradores a otro lugar" },
    ],
    how_h2: "Cómo Funciona",
    how_sub: "Tres pasos. 48 horas. Listo.",
    steps: [
      { step: "01", title: "Aprendemos Tu Negocio", desc: "Completas un formulario corto sobre tu negocio — horarios, servicios, preguntas frecuentes, precios. Toma 10 minutos." },
      { step: "02", title: "Construimos Tu Chatbot", desc: "Entrenamos una IA personalizada con la información de tu negocio. Aprende todo lo que tus clientes podrían preguntar." },
      { step: "03", title: "En Línea en 48 Horas", desc: "Lo instalamos en tu sitio web y página de Facebook. Tu IA comienza a responder clientes de inmediato." },
    ],
    included_h2: "Todo Incluido",
    features: [
      "✅ Respuestas automáticas 24/7 — nunca pierdas una pregunta",
      "✅ Responde tus preguntas frecuentes al instante",
      "✅ Ayuda a los clientes a reservar citas",
      "✅ Funciona en tu sitio web Y página de Facebook",
      "✅ En línea en 48 horas",
      "✅ Pago único — sin cargos mensuales",
      "✅ Entrenado específicamente para TU negocio",
      "✅ Maneja conversaciones ilimitadas simultáneamente",
    ],
    pricing_h2: "Precio Simple",
    pricing_sub: "Sin suscripciones. Sin sorpresas.",
    pricing_label: "Configuración Única",
    pricing_note: "Paga una vez. Tuyo para siempre.",
    pricing_items: [
      "Chatbot de IA personalizado para tu negocio",
      "Instalado en sitio web + Facebook",
      "En línea en 48 horas",
      "Sin tarifas mensuales — nunca",
      "Conversaciones de clientes ilimitadas",
    ],
    pricing_cta: "Obtén Tu Chatbot de IA Ahora",
    pricing_secure: "Pago seguro. Confirmación instantánea.",
    faq_h2: "Preguntas Frecuentes",
    faqs: [
      { q: "¿Necesito ser técnico para usar esto?", a: "Para nada. Nosotros manejamos todo — configuración, instalación y ajustes. Solo completas un formulario corto sobre tu negocio y nosotros hacemos el resto." },
      { q: "¿Para qué tipos de negocios es esto?", a: "Cualquier negocio local con clientes que hacen preguntas — restaurantes, salones, barberías, gimnasios, consultorios dentales, agentes de bienes raíces, contratistas y más." },
      { q: "¿Realmente no hay tarifa mensual?", a: "Sí. Pagas $197 una vez y el chatbot es tuyo. Creemos en precios transparentes — sin sorpresas, sin suscripciones." },
      { q: "¿Qué pasa si quiero cambios después de que esté en línea?", a: "Envíanos un correo a clawzbotz@gmail.com y actualizaremos la información de tu chatbot. Las actualizaciones pequeñas siempre son gratuitas." },
    ],
    final_h2: "¿Listo para dejar de perder clientes?",
    final_sub: "Únete a negocios locales que nunca duermen ante las preguntas de clientes.",
    final_cta: "Comenzar — $197",
    tagline: "Tu negocio, siempre activo.",
  },
  de: {
    nav_cta: "Loslegen",
    badge: "🤖 KI-gestützter Kundenservice für lokale Unternehmen",
    hero_h1_1: "Verpassen Sie nie wieder einen",
    hero_h1_2: "Kunden",
    hero_h1_3: "",
    hero_sub: "Wir bauen einen maßgeschneiderten KI-Chatbot für Ihr Unternehmen, der Kundenfragen rund um die Uhr beantwortet — während Sie schlafen, essen und Ihr Leben genießen.",
    hero_cta: "Ihren KI-Chatbot holen — $197",
    hero_note: "Einmalige Gebühr. Keine monatlichen Kosten. Live in 48 Stunden.",
    problem_h2_1: "Ihre Kunden haben Fragen um",
    problem_h2_2: "2 Uhr nachts.",
    problem_sub: "Sie schlafen. Sie bekommen keine Antwort. Also gehen sie zur Konkurrenz.",
    pain: [
      { emoji: "📞", text: "Verpasste Anrufe nach Geschäftszeiten bedeuten verlorene Verkäufe" },
      { emoji: "❓", text: "Unbeantwortete Fragen zerstören das Kundenvertrauen" },
      { emoji: "😤", text: "Langsame Antworten schicken Käufer woanders hin" },
    ],
    how_h2: "So Funktioniert Es",
    how_sub: "Drei Schritte. 48 Stunden. Fertig.",
    steps: [
      { step: "01", title: "Wir Lernen Ihr Unternehmen", desc: "Sie füllen ein kurzes Formular über Ihr Unternehmen aus — Öffnungszeiten, Dienstleistungen, FAQs, Preise. Dauert 10 Minuten." },
      { step: "02", title: "Wir Bauen Ihren Chatbot", desc: "Wir trainieren eine benutzerdefinierte KI mit Ihren Unternehmensinformationen. Sie lernt alles, was Ihre Kunden fragen könnten." },
      { step: "03", title: "In 48 Stunden Live", desc: "Wir installieren es auf Ihrer Website und Facebook-Seite. Ihre KI beginnt sofort, Kunden zu antworten." },
    ],
    included_h2: "Alles Inklusive",
    features: [
      "✅ 24/7 KI-Antworten — nie eine Frage verpassen",
      "✅ Beantwortet Ihre FAQs sofort und genau",
      "✅ Hilft Kunden bei der Terminbuchung",
      "✅ Funktioniert auf Ihrer Website UND Facebook-Seite",
      "✅ Live innerhalb von 48 Stunden",
      "✅ Einmalige Gebühr — nie monatliche Kosten",
      "✅ Speziell für IHR Unternehmen trainiert",
      "✅ Bearbeitet unbegrenzte Gespräche gleichzeitig",
    ],
    pricing_h2: "Einfache Preisgestaltung",
    pricing_sub: "Keine Abonnements. Keine Überraschungen.",
    pricing_label: "Einmalige Einrichtung",
    pricing_note: "Einmal zahlen. Für immer Ihres.",
    pricing_items: [
      "Maßgeschneiderter KI-Chatbot für Ihr Unternehmen",
      "Installiert auf Website + Facebook",
      "Live innerhalb von 48 Stunden",
      "Keine monatlichen Gebühren — niemals",
      "Unbegrenzte Kundengespräche",
    ],
    pricing_cta: "Jetzt Ihren KI-Chatbot Holen",
    pricing_secure: "Sicherer Checkout. Sofortige Bestätigung.",
    faq_h2: "Häufige Fragen",
    faqs: [
      { q: "Muss ich technisch sein, um dies zu nutzen?", a: "Überhaupt nicht. Wir kümmern uns um alles — Einrichtung, Installation und Konfiguration. Sie füllen nur ein kurzes Formular über Ihr Unternehmen aus und wir erledigen den Rest." },
      { q: "Für welche Art von Unternehmen ist das?", a: "Jedes lokale Unternehmen mit Kunden, die Fragen stellen — Restaurants, Salons, Friseursalons, Fitnessstudios, Zahnarztpraxen, Immobilienmakler, Auftragnehmer und mehr." },
      { q: "Gibt es wirklich keine monatliche Gebühr?", a: "Ja. Sie zahlen einmal $197 und der Chatbot gehört Ihnen. Wir glauben an klare Preise — keine Überraschungen, keine Abonnements." },
      { q: "Was, wenn ich nach dem Start Änderungen möchte?", a: "Schreiben Sie uns an clawzbotz@gmail.com und wir aktualisieren die Informationen Ihres Chatbots. Kleine Updates sind immer kostenlos." },
    ],
    final_h2: "Bereit, keine Kunden mehr zu verpassen?",
    final_sub: "Schließen Sie sich lokalen Unternehmen an, die Kundenfragen nie schlafen lassen.",
    final_cta: "Loslegen — $197",
    tagline: "Ihr Unternehmen, immer aktiv.",
  },
};

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function RevealSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${className}`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState<"en" | "es" | "de">("en");
  const t = translations[lang];

  return (
    <main className="min-h-screen bg-gray-900 text-white overflow-x-hidden">

      {/* Animated background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-40 w-80 h-80 bg-cyan-400/8 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-cyan-600/8 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* NAV */}
      <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold text-cyan-400 tracking-tight">AutoChat AI</span>
          <div className="flex items-center gap-3">
            {/* Language switcher */}
            <div className="flex gap-1 bg-gray-800 rounded-lg p-1">
              {(["en", "es", "de"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                    lang === l
                      ? "bg-cyan-500 text-gray-950"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {l === "en" ? "EN" : l === "es" ? "ES" : "DE"}
                </button>
              ))}
            </div>
            <a
              href="#pricing"
              className="bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-semibold px-5 py-2 rounded-lg text-sm transition-all hover:scale-105"
            >
              {t.nav_cta}
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative z-10 pt-36 pb-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-sm font-medium px-4 py-2 rounded-full mb-8 animate-bounce-slow">
            {t.badge}
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight animate-fade-in">
            {t.hero_h1_1}{" "}
            <span className="text-cyan-400 relative">
              {t.hero_h1_2}
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-cyan-400/50 rounded-full" />
            </span>{" "}
            {t.hero_h1_3}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t.hero_sub}
          </p>
          <a
            href="#pricing"
            className="inline-block bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold text-lg px-10 py-5 rounded-xl transition-all hover:scale-105 shadow-xl shadow-cyan-500/30 animate-pulse-glow"
          >
            {t.hero_cta}
          </a>
          <p className="mt-5 text-gray-400 text-sm">{t.hero_note}</p>

          {/* Floating stats */}
          <div className="mt-16 flex flex-wrap justify-center gap-6">
            {[
              { num: "24/7", label: "Always Online" },
              { num: "48h", label: "Setup Time" },
              { num: "$0", label: "Monthly Fees" },
            ].map((s, i) => (
              <div key={i} className="bg-gray-800/60 border border-gray-700/50 backdrop-blur-sm rounded-2xl px-8 py-4 hover:border-cyan-500/50 transition-all hover:-translate-y-1">
                <div className="text-3xl font-black text-cyan-400">{s.num}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="relative z-10 py-24 px-6 bg-gray-800/40 border-y border-gray-700/30">
        <RevealSection>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              {t.problem_h2_1}{" "}
              <span className="text-red-400 animate-pulse">{t.problem_h2_2}</span>
            </h2>
            <p className="text-xl text-gray-300 mb-14">{t.problem_sub}</p>
            <div className="grid md:grid-cols-3 gap-6">
              {t.pain.map((item, i) => (
                <div key={i} className="bg-gray-800/80 border border-gray-600/50 rounded-2xl p-7 hover:border-red-400/40 hover:-translate-y-1 transition-all duration-300">
                  <div className="text-5xl mb-4">{item.emoji}</div>
                  <p className="text-gray-200 font-medium">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative z-10 py-24 px-6">
        <RevealSection>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-4">{t.how_h2}</h2>
            <p className="text-center text-gray-400 mb-16 text-lg">{t.how_sub}</p>
            <div className="grid md:grid-cols-3 gap-10">
              {t.steps.map((item, i) => (
                <div key={i} className="relative group">
                  <div className="text-7xl font-black text-cyan-500/15 mb-3 group-hover:text-cyan-500/30 transition-colors">{item.step}</div>
                  <h3 className="text-xl font-bold mb-3 text-cyan-400">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  {i < 2 && (
                    <div className="hidden md:block absolute top-8 -right-5 text-gray-600 text-2xl">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* WHAT THEY GET */}
      <section className="relative z-10 py-24 px-6 bg-gray-800/40 border-y border-gray-700/30">
        <RevealSection>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-14">{t.included_h2}</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {t.features.map((item, i) => (
                <div key={i} className="bg-gray-800/60 border border-gray-600/40 hover:border-cyan-500/40 rounded-xl px-6 py-4 text-gray-200 hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* PRICING */}
      <section id="pricing" className="relative z-10 py-28 px-6">
        <RevealSection>
          <div className="max-w-lg mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">{t.pricing_h2}</h2>
            <p className="text-gray-400 mb-14 text-lg">{t.pricing_sub}</p>
            <div className="bg-gray-800 border-2 border-cyan-500 rounded-3xl p-10 shadow-2xl shadow-cyan-500/15 hover:shadow-cyan-500/25 transition-shadow duration-500">
              <div className="text-cyan-400 font-semibold text-lg mb-3">{t.pricing_label}</div>
              <div className="text-8xl font-black mb-2 bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">$197</div>
              <div className="text-gray-400 mb-10">{t.pricing_note}</div>
              <ul className="text-left space-y-4 mb-10 text-gray-300">
                {t.pricing_items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="text-cyan-400 text-lg">→</span> {item}
                  </li>
                ))}
              </ul>
              <a
                href="#stripe-checkout"
                className="block w-full bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold text-xl py-5 rounded-xl transition-all hover:scale-105 shadow-lg shadow-cyan-500/30"
              >
                {t.pricing_cta}
              </a>
              <p className="mt-4 text-gray-500 text-sm">{t.pricing_secure}</p>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* FAQ */}
      <section className="relative z-10 py-24 px-6 bg-gray-800/40 border-y border-gray-700/30">
        <RevealSection>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">{t.faq_h2}</h2>
            <div className="space-y-4">
              {t.faqs.map((item, i) => (
                <div key={i} className="bg-gray-800/60 border border-gray-600/40 hover:border-cyan-500/30 rounded-2xl p-7 transition-all duration-200 hover:-translate-y-0.5">
                  <h3 className="font-bold text-lg text-cyan-400 mb-3">{item.q}</h3>
                  <p className="text-gray-300 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* FINAL CTA */}
      <section className="relative z-10 py-28 px-6 text-center">
        <RevealSection>
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">{t.final_h2}</h2>
            <p className="text-gray-300 text-lg mb-12">{t.final_sub}</p>
            <a
              href="#pricing"
              className="inline-block bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold text-xl px-14 py-6 rounded-xl transition-all hover:scale-105 shadow-xl shadow-cyan-500/30"
            >
              {t.final_cta}
            </a>
          </div>
        </RevealSection>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-gray-700/50 py-10 px-6 text-center text-gray-500 text-sm bg-gray-900/80">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-cyan-400 font-bold text-lg">AutoChat AI</span>
          <span>{t.tagline}</span>
          <a href="mailto:clawzbotz@gmail.com" className="hover:text-cyan-400 transition-colors">
            clawzbotz@gmail.com
          </a>
        </div>
      </footer>

    </main>
  );
}
