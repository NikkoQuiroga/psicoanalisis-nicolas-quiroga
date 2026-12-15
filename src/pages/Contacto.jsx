import PageMeta from "../components/PageMeta.jsx";
import React from "react";
import { Link } from "react-router-dom";
import AgendaForm from "../components/AgendaForm.jsx";

export default function Contacto() {
  const email = import.meta.env.VITE_CONTACT_EMAIL || "lic.nicolasquiroga@outlook.com";

  return (
    <>
      <PageMeta
        title="Primera entrevista online y en Olivos | Nicolás Quiroga"
        description="Consultá por WhatsApp o email los horarios de Nicolás Quiroga, psicólogo en Olivos y online. Honorarios y duración de la primera entrevista."
      />
      <section id="agenda" className="reading-section">
        <div className="reading-columns">
          <div>
            <p className="home-eyebrow">Contacto · Olivos y online</p>
            <h1>Consultá por una primera entrevista</h1>
            <p>Podés escribirme para preguntar por horarios. Lo que te trae a consultar podemos hablarlo en la entrevista.</p>
            <p>Atiendo de lunes a viernes de 9 a 21 h, hora de Argentina, según disponibilidad.</p>
            <p className="text-sm">Si preferís usar el correo, escribime a <a className="break-words underline underline-offset-4" href={`mailto:${email}`}>{email}</a>.</p>
          </div>
          <div id="agenda-form" className="agenda-panel"><AgendaForm /></div>
        </div>
      </section>
      <section className="reading-section border-y border-black/10 bg-white/60">
        <div className="reading-columns">
          <h2>¿Dónde nos encontramos?</h2>
          <div>
            <p>Podemos vernos en el <Link className="underline underline-offset-4" to="/psicologo-olivos/">consultorio en Olivos</Link> o <Link className="underline underline-offset-4" to="/psicoanalisis-online/">por videollamada</Link>. Te paso la dirección exacta al confirmar el turno presencial.</p>
            <p>Si vivís fuera de Argentina, indicame el país para revisar la diferencia horaria y confirmar si puedo atenderte allí.</p>
          </div>
        </div>
      </section>
    </>
  );
}
