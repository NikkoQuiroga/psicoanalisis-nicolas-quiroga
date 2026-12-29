import InterviewHero from "../components/InterviewHero.jsx";
import { SITE_URL } from "../seo/site.js";
import React from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

const professionalProfiles = [
  {
    label: "Doctoralia",
    href: "https://www.doctoraliar.com/nicolas-quiroga/psicologo/olivos",
  },
  {
    label: "Psychology Today",
    href: "https://www.psychologytoday.com/profile/1783533",
  },
  {
    label: "BuscoPsi",
    href: "https://buscopsi.com/psicologo/nicolas-quiroga/",
  },
  {
    label: "Psicólogos Buenos Aires",
    href: "https://psicologosbuenosaires.com/nicolas-quiroga-psicoanalista-clinico-para-sobrepensamiento-y-ansiedad-2144",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lic-nicolas-quiroga/",
  },
];

export default function PsicoanalistaOlivos() {
  const site = SITE_URL;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Psicólogo en Olivos y psicoanálisis presencial",
    serviceType: "Psicología clínica y psicoanálisis",
    "@id": `${site}/psicologo-olivos/#service`,
    url: `${site}/psicologo-olivos/`,
    provider: { "@id": `${site}/sobre-mi/#nicolas-quiroga` },
    areaServed: [
      { "@type": "City", name: "Olivos" },
      { "@type": "AdministrativeArea", name: "Vicente López" },
      { "@type": "AdministrativeArea", name: "Zona Norte Buenos Aires" },
    ],
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Helmet>
      <InterviewHero variant="olivos" />
      <section className="reading-section">
        <div className="reading-columns">
          <div>
            <p className="home-eyebrow">Olivos, Vicente López</p>
            <h2>Consultorio cerca de la estación Olivos</h2>
            <img className="mt-5 aspect-[5/4] w-full rounded-2xl object-cover object-[center_30%] md:hidden"
              src="/media/consultorio-psicoanalisis-olivos-divan.webp" alt="El diván del consultorio en Olivos"
              loading="lazy" width="1024" height="1536" />
          </div>
          <div>
            <p>Atiendo a adultos en la zona de Av. del Libertador, cerca de la estación Olivos, en Zona Norte. Si venís en tren desde La Lucila o Martínez, la referencia es la estación Olivos del ramal Tigre de la línea Mitre. Te paso la dirección exacta cuando confirmamos el turno.</p>
            <p>La atención es particular. Te cuento qué horarios tengo disponibles y, antes de venir, acordamos el día y la forma de pago.</p>
            <Link to="/ubicacion/" className="home-text-link">Ver ubicación y cómo llegar</Link>
          </div>
        </div>
      </section>
      <section className="reading-section border-y border-black/10 bg-white/60">
        <div className="reading-columns">
          <div>
            <p className="home-eyebrow">Psicoanálisis presencial</p>
            <h2>Si te cuesta empezar a hablar</h2>
          </div>
          <div>
            <p>Podés contarme qué te pasó esta semana, qué te viene quitando el sueño o por qué decidiste buscar un psicólogo. Si hiciste terapia antes, también me interesa saber qué te sirvió y qué te resultó difícil.</p>
            <p>Trabajo con personas que consultan por ansiedad, sobrepensamiento, autoexigencia o conflictos que se repiten. Podemos ir poniéndole palabras a eso que te preocupa, aunque todavía te cueste explicarlo.</p>
            <p><Link className="underline underline-offset-4" to="/blog/primera-sesion-psicologo/">¿Qué puedo decir en la primera sesión si me quedo en blanco?</Link></p>
            <p>Al final de la entrevista conversamos sobre cómo seguir, con qué frecuencia encontrarnos y las dudas que te hayan quedado.</p>
            <Link to="/sobre-mi/" className="home-text-link">Mi recorrido como psicólogo y psicoanalista</Link>
          </div>
        </div>
      </section>
      <section className="reading-section">
        <div className="reading-columns">
          <div>
            <p className="home-eyebrow">Formación y opiniones</p>
            <h2>Antes de decidir</h2>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
              {professionalProfiles.map(profile => (
                <a key={profile.href} href={profile.href} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 text-sm underline underline-offset-4">
                  {profile.label}<ExternalLink aria-hidden="true" size={14} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p>Si querés consultar por una primera entrevista en Olivos, podés escribirme para preguntar qué horarios hay. Por WhatsApp alcanza con eso.</p>
            <div className="mt-5"><WhatsAppLink placement="olivos_footer">Consultar horarios por WhatsApp</WhatsAppLink></div>
            <Link to="/psicoanalisis-online/" className="home-text-link">También atiendo online por videollamada</Link>
          </div>
        </div>
      </section>
    </>
  );
}
