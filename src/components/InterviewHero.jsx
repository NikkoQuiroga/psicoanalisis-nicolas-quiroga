import PageMeta from "./PageMeta.jsx";
import React from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import { SITE_URL } from "../seo/site.js";
import WhatsAppLink from "./WhatsAppLink.jsx";
import { argentinaFee } from "../content/fees.js";

const office = "/media/consultorio-psicoanalisis-olivos-divan.webp";
const studio = "/media/nicolas-quiroga-estudio-clinico.webp";

const variants = {
  olivos: {
    title: "Psicólogo en Olivos, Vicente López | Nicolás Quiroga",
    description: "Atención psicológica presencial para adultos cerca de la estación Olivos. Conocé el consultorio, cómo es la primera entrevista, horarios y honorarios.",
    image: office,
    label: "Psicólogo en Olivos · Presencial",
    intro: "¿Cómo sería",
    emphasis: "sentarnos a hablar?",
    scene: "Tal vez venís porque te cuesta decir que no. Aceptás algo que no querías hacer y después te quedás con bronca.",
    lead: "Podemos empezar por la última vez que te pasó.",
    question: "¿Qué imaginabas que iba a pasar si decías que no?",
    approach: "La primera entrevista también es para que vos puedas decidir si te sentís a gusto hablando conmigo.",
    action: "Consultar horarios por WhatsApp",
    note: "Te paso la dirección al confirmar el turno.",
  },
  online: {
    title: "Psicoanálisis online en Argentina | Psicólogo Nicolás Quiroga",
    description: `Psicoanálisis online para adultos con Nicolás Quiroga, psicólogo UBA. Videollamadas de 40 minutos. ${argentinaFee} ARS en Argentina y USD 35 desde el exterior.`,
    image: studio,
    label: "Psicoanálisis online en Argentina",
    intro: "¿Por dónde empiezo",
    emphasis: "cuando se prende la cámara?",
    scene: "Quizás ya sabías qué querías contarme y, al conectarte, te quedaste en blanco. Podés empezar por decirme eso.",
    lead: "Yo escucho, pregunto y a veces vuelvo a una frase que dijiste al pasar.",
    question: "¿Qué te hizo pedir la entrevista justo ahora?",
    approach: "En esa primera videollamada también podés preguntarme cómo trabajo y ver si te resulta cómodo hablar así.",
    action: "Consultar por WhatsApp",
    note: "Podés preguntarme por horarios sin contarme nada personal.",
  },
};

export default function InterviewHero({ variant }) {
  const copy = variants[variant];
  const isOffice = variant === "olivos";
  const alt = copy.image === office ? "Nicolás Quiroga en el diván del consultorio de Olivos" : "Nicolás Quiroga en su estudio";
  return (
    <>
      <PageMeta
        title={copy.title}
        description={copy.description}
      />
      <Helmet>
        <link rel="preload" as="image" media="(min-width: 768px)" href={copy.image} />
        <meta property="og:image" content={SITE_URL + copy.image} />
        <meta property="og:image:alt" content={alt} />
        <meta name="twitter:image" content={SITE_URL + copy.image} />
      </Helmet>
      <section className={`interview interview-${variant}`} aria-labelledby="interview-title">
        <div className="interview-inner">
          <div className="interview-copy">
            <p className="home-eyebrow">{copy.label}</p>
            <h1 id="interview-title">{copy.intro} <em>{copy.emphasis}</em></h1>
            <p>{copy.scene}</p>
            <p>{copy.lead} <span className="interview-question">{copy.question}</span></p>
            <p>{copy.approach}</p>
            <div className="interview-contact">
              <p>
                <strong>40 minutos · {argentinaFee} ARS</strong> {isOffice ? "por sesión" : "en Argentina"}
                <span>{isOffice ? "Lunes a viernes de 9 a 21 h" : "USD 35 por sesión desde el exterior"}</span>
              </p>
              <WhatsAppLink placement={`${variant}_hero`}>{copy.action}</WhatsAppLink>
              <p className="interview-note">{copy.note}</p>
            </div>
          </div>
          <div className="interview-photo">
            <img src={copy.image} alt={alt}
              width="1024" height="1536" loading="lazy" fetchPriority="high" />
          </div>
        </div>
      </section>
    </>
  );
}
