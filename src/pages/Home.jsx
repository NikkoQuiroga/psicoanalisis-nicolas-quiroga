import React from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import { Link } from "react-router-dom";
import { MapPin, Video } from "lucide-react";
import AgendaForm from "../components/AgendaForm.jsx";
import InterviewHero from "../components/InterviewHero.jsx";
import ReviewHighlights from "../components/ReviewHighlights.jsx";
import { homeFaqs } from "../content/homeFaqs.js";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map(faq => ({
    "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Home() {
  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <InterviewHero variant="home" />
      <section id="como-empezar" className="reading-section">
        <div className="reading-columns">
          <div>
            <p className="home-eyebrow">La primera entrevista</p>
            <h2>¿Qué hago mientras me contás lo que te pasa?</h2>
          </div>
          <div>
            <p>Escucho y hago preguntas. Si me decís que siempre te pasa lo mismo, me interesa que podamos volver a una de esas veces. ¿Con quién estabas? ¿En qué momento te diste cuenta? ¿Qué hiciste después?</p>
            <p>También podés venir porque te cuesta dormir, porque estás atravesando una separación o porque hace tiempo que te sentís mal y todavía te cuesta explicarlo.</p>
            <p>Trabajo con adultos desde el psicoanálisis. Al terminar, podemos conversar sobre lo que esperás de este espacio y decidir si seguimos.</p>
            <Link to="/sobrepensamiento-experiencia-personal/" className="home-text-link">Por qué me interesé en el sobrepensamiento</Link>
          </div>
        </div>
      </section>
      <ReviewHighlights />
      <section className="reading-section">
        <div className="reading-columns">
          <div>
            <p className="home-eyebrow">Dónde atiendo</p>
            <h2>En Olivos o por videollamada</h2>
            <img className="mt-6 aspect-[5/3] w-full rounded-2xl object-cover object-[center_29%] md:hidden"
              src="/media/consultorio-psicoanalisis-olivos-divan.webp" loading="lazy" width="1024" height="1536"
              alt="Nicolás Quiroga en su consultorio de Olivos" />
          </div>
          <div className="grid gap-7">
            <article>
              <h3><MapPin aria-hidden="true" size={20} /> Consultorio en Olivos</h3>
              <p>En Vicente López, cerca de la estación Olivos. Te comparto la dirección exacta al confirmar el turno.</p>
              <Link to="/psicologo-olivos/" className="home-text-link">Conocer el consultorio y los horarios</Link>
            </article>
            <article>
              <h3><Video aria-hidden="true" size={20} /> Psicoanálisis online</h3>
              <p>Sesiones en español desde un lugar donde puedas hablar con privacidad. Si vivís fuera de Argentina, consultame para confirmar si podemos trabajar desde tu país.</p>
              <Link to="/psicoanalisis-online/" className="home-text-link">Cómo es una entrevista online</Link>
            </article>
          </div>
        </div>
      </section>
      <section className="border-y border-black/10 bg-white/60">
        <div className="mx-auto max-w-3xl px-5 py-10 md:py-14">
          <h2 className="h-serif text-3xl font-semibold md:text-4xl">Antes de consultar</h2>
          <div className="mt-6">
            {homeFaqs.map(faq => (
              <details key={faq.question} className="border-b border-black/15 py-4">
                <summary className="cursor-pointer font-semibold leading-relaxed">{faq.question}</summary>
                <p className="mt-3 leading-relaxed text-sumi/80">{faq.answer}</p>
              </details>
            ))}
          </div>
          <Link to="/faq/" className="home-text-link">Ver todas las preguntas frecuentes</Link>
        </div>
      </section>
      <section id="agenda" className="reading-section">
        <div className="reading-columns">
          <div>
            <p className="home-eyebrow">Contacto</p>
            <h2>¿Qué horarios te quedan bien?</h2>
            <p>Atiendo de lunes a viernes de 9 a 21 h, según disponibilidad. Si todavía tenés alguna duda, también podés escribirme para preguntarme eso.</p>
            <p className="border-t border-black/15 pt-5 text-sm">Soy licenciado en Psicología por la Universidad de Buenos Aires, con posgrado en Psicoanálisis Lacaniano en ALEF.</p>
            <Link to="/sobre-mi/" className="home-text-link">Mi formación y recorrido</Link>
          </div>
          <div id="agenda-form" className="agenda-panel"><AgendaForm /></div>
        </div>
      </section>
    </>
  );
}
