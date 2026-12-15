import InterviewHero from "../components/InterviewHero.jsx";
import { phone } from "../utils/wa.js";
import { SITE_URL } from "../seo/site.js";
import React from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import AgendaForm from "../components/AgendaForm.jsx";
import { Link } from "react-router-dom";


export default function PsicoanalisisOnlineLanding() {
  const site = SITE_URL;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Psicoanálisis online",
    serviceType: "Psicoanálisis clínico online",
    provider: {
      "@type": "Psychologist",
      name: "Lic. Nicolás Quiroga",
      url: site,
      telephone: `+${phone}`,
    },
    areaServed: [
      { "@type": "Country", name: "Argentina" },
      { "@type": "Place", name: "Exterior" },
    ],
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Helmet>
      <InterviewHero variant="online" />
      <section className="reading-section">
        <div className="reading-columns">
          <div>
            <p className="home-eyebrow">Psicólogo online · Adultos</p>
            <h2>Cómo trabajo por videollamada</h2>
          </div>
          <div>
            <p>A veces, mientras me contás algo que pasó el lunes en el trabajo, te acordás de una conversación del domingo en tu casa. Me interesa escuchar qué tienen que ver para vos esas dos situaciones.</p>
            <p>Trabajo desde el psicoanálisis. Podés consultar por ansiedad, por la dificultad para dormir, por algo que se repite en tus vínculos o por una decisión a la que le venís dando vueltas.</p>
            <p>Al terminar la primera entrevista, hablamos de lo que estás buscando y de cómo podríamos seguir. Si decidimos continuar, acordamos la frecuencia de las sesiones.</p>
            <Link to="/blog/psicoanalisis-online-funciona/" className="home-text-link">¿Qué cambia al hacer psicoanálisis online?</Link>
          </div>
        </div>
      </section>
      <section className="reading-section border-y border-black/10 bg-white/60">
        <div className="reading-columns">
          <div>
            <p className="home-eyebrow">Antes de conectarte</p>
            <h2>Un momento para hablar con privacidad</h2>
          </div>
          <div>
            <p>Buscá un lugar donde puedas hablar sin interrupciones. Necesitás una conexión estable y un celular o una computadora con cámara y micrófono. Acordamos el medio de conexión y la forma de pago antes de la sesión.</p>
            <p>Atiendo en español desde Argentina. Si vivís en otro país, indicame desde dónde te conectarías para revisar la diferencia horaria y confirmar si puedo atenderte allí según la normativa local.</p>
            <Link to="/psicologo-olivos/" className="home-text-link">Conocer la atención presencial en Olivos</Link>
          </div>
        </div>
      </section>
      <section id="agenda" className="reading-section">
        <div className="reading-columns">
          <div>
            <p className="home-eyebrow">Horarios y honorarios</p>
            <h2>Tu primera entrevista online</h2>
            <p>Atiendo de lunes a viernes de 9 a 21 h, hora de Argentina, según disponibilidad. Podés preguntarme por los horarios o proponer una franja que te resulte cómoda.</p>
          </div>
          <div className="agenda-panel" id="agenda-form"><AgendaForm onlineOnly /></div>
        </div>
      </section>
    </>
  );
}
