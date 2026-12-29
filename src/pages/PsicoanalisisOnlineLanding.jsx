import InterviewHero from "../components/InterviewHero.jsx";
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
    "@id": `${site}/psicoanalisis-online/#service`,
    url: `${site}/psicoanalisis-online/`,
    provider: { "@id": `${site}/sobre-mi/#nicolas-quiroga` },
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
            <p><Link className="underline underline-offset-4" to="/blog/primera-sesion-psicologo/">¿Qué puedo decir en la primera sesión si me quedo en blanco?</Link></p>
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
            <h2 className="mt-6">¿Puedo hacer psicoanálisis online si vivo en el exterior?</h2>
            <p>Atiendo en español desde Argentina. Si vivís en otro país, primero necesito saber desde dónde te conectarías para confirmar si puedo atenderte según la normativa local.</p>
            <p>Podés escribirme, por ejemplo, “Vivo en Madrid y puedo los miércoles después de las 18, hora de acá”. Con la ciudad y tu horario local podemos revisar la diferencia horaria, incluso cuando cambia la hora en tu país.</p>
            <p>Desde el exterior, cada sesión de 40 minutos cuesta USD 35. Antes de reservar acordamos el medio de pago y confirmamos a qué hora nos conectamos en cada país.</p>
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
