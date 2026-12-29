import PageMeta from "../components/PageMeta.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";
import { SITE_URL } from "../seo/site.js";
import React from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { clinicalTexts } from "../content/clinicalTexts.js";

export default function ClinicalTextArticle() {
  const { slug } = useParams();
  const text = clinicalTexts[slug];
  const site = SITE_URL;

  if (!text) return <Navigate to="/blog/" replace />;

  const url = `${site}${text.path}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: text.shortTitle,
    name: text.title,
    description: text.description,
    datePublished: text.datePublished,
    dateModified: text.dateModified,
    inLanguage: "es-AR",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Person",
      "@id": `${site}/sobre-mi/#nicolas-quiroga`,
      name: "Nicolás Quiroga",
      url: `${site}/sobre-mi/`,
    },
    publisher: {
      "@type": "Person",
      "@id": `${site}/sobre-mi/#nicolas-quiroga`,
      name: "Nicolás Quiroga",
    },
    about: text.keywords.map((keyword) => ({ "@type": "Thing", name: keyword })),
  };

  return (
    <>
      <PageMeta
        title={text.title}
        description={text.description}
      />
      <Helmet>
        <meta name="keywords" content={text.keywords.join(", ")} />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={text.datePublished} />
        <meta property="article:modified_time" content={text.dateModified} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>

      <article>
        <header className="relative overflow-hidden border-b border-black/10 bg-[#F1E9DC]">
          <img
            src="/media/suminagashi-fondo-960.webp" fetchPriority="low"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-[0.065] mix-blend-multiply"
          />
          <div className="relative mx-auto max-w-[48rem] px-5 py-10 md:py-16">
            <Link to="/blog/" className="inline-flex items-center gap-2 text-sm font-semibold text-sumi/65 hover:text-sumi">
              <ArrowLeft className="h-4 w-4" />
              Textos clínicos
            </Link>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-sumi/55">
              {text.readingTime}
            </p>
            <h1 className="h-serif mt-3 text-4xl font-semibold leading-tight md:text-6xl">
              {text.shortTitle}
            </h1>
            <p className="mt-3 text-sm text-sumi/65">Por <Link to="/sobre-mi/" className="underline underline-offset-4">Nicolás Quiroga</Link> · Psicólogo, M.N. 59.272</p>
            <p className="mt-5 text-base leading-relaxed text-sumi/75 md:text-lg">
              {text.lead}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-[44rem] px-5 py-10 md:py-14">
          <div className="prose-lite max-w-none">
            {text.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>

          {text.related && (
            <p className="mt-8">
              <Link className="underline underline-offset-4" to={text.related.path}>{text.related.label}</Link>
            </p>
          )}

          <aside className="mt-10 rounded-3xl border border-black/10 bg-white/72 p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sumi/45">
              Consulta
            </p>
            <h2 className="h-serif mt-2 text-3xl font-semibold">
              Si esto toca algo de tu historia, podemos trabajarlo.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-sumi/70">
              Atiendo como <Link className="underline underline-offset-4" to="/psicologo-olivos/">psicólogo en Olivos</Link> y online. La primera entrevista sirve
              para ubicar qué está pasando y si este encuadre tiene sentido para vos.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <WhatsAppLink placement="article_footer" className="inline-flex items-center gap-2 rounded-full bg-sumi px-5 py-3 text-sm font-semibold text-white">Consultar por WhatsApp</WhatsAppLink>
              <Link to="/psicoanalisis-online/" className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold">
                Consultar por psicoanálisis online
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
