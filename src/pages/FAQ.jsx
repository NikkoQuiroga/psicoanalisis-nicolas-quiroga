import PageMeta from "../components/PageMeta.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";
import { SITE_URL } from "../seo/site.js";
import React from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { faqCategories as categories } from "../content/faq.js";

function AccordionItem({ q, a }) {
  return (
    <details className="border-b border-black/10 last:border-0">
      <summary className="cursor-pointer py-5 font-medium leading-snug">{q}</summary>
      <p className="pb-5 leading-relaxed text-sumi/80">{a}</p>
    </details>
  );
}

export default function FAQ() {
  const site = SITE_URL;
  const url = `${site}/faq/`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    inLanguage: "es-AR",
    mainEntity: categories.flatMap((category) =>
      category.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    ),
  };

  return (
    <>
      <PageMeta
        title="Preguntas frecuentes | Psicólogo en Olivos — Nicolás Quiroga"
        description="Preguntas frecuentes sobre atención psicológica y psicoanálisis con Nicolás Quiroga en Olivos y online: modalidad, honorarios, confidencialidad y encuadre."
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="bg-washi border-b border-black/5">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <p className="text-xs font-medium uppercase tracking-widest text-gold mb-3">
            Preguntas frecuentes
          </p>
          <h1 className="h-serif text-4xl md:text-5xl font-semibold text-sumi leading-tight mb-4">
            ¿Cómo funciona?
          </h1>
          <p className="text-base text-sumi/65 max-w-xl leading-relaxed">
            Todo lo que necesitás saber antes de tu primera sesión. Si algo no
            está acá,{" "}
            <WhatsAppLink placement="faq_intro" className="inline-flex items-center gap-1 underline underline-offset-4">escribime por WhatsApp</WhatsAppLink>
            .
          </p>
        </div>
      </section>

      {/* Accordion por categorías */}
      <section className="mx-auto max-w-3xl px-5 py-14 space-y-12">
        {categories.map((cat) => (
          <div key={cat.label}>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gold mb-1">
              {cat.label}
            </h2>
            <div className="rounded-2xl bg-white/70 border border-black/5 px-5">
              {cat.items.map((item) => (
                <AccordionItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-3xl px-5 pb-20">
        <div className="rounded-2xl bg-sumi text-washi p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-2">
              ¿Todo claro?
            </p>
            <p className="text-lg font-medium leading-snug">
              Consultá por una primera entrevista
            </p>
            <p className="text-sm text-washi/65 mt-1">
              Conversamos sobre tu consulta y cómo seguir.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <WhatsAppLink placement="faq_footer" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-gold text-sumi text-sm font-medium hover:bg-gold2">WhatsApp</WhatsAppLink>
            <Link
              to="/contacto/"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 border border-washi/20 text-washi/80 text-sm hover:bg-white/10 transition-colors"
            >
              Consultar horarios <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
