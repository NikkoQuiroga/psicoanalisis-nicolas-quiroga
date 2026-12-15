import React from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, MapPin, Video } from "lucide-react";
import AgendaForm from "../components/AgendaForm.jsx";
import PageMeta from "../components/PageMeta.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";
import { SITE_URL } from "../seo/site.js";

const office = "/media/consultorio-psicoanalisis-olivos-divan.webp";
const alt = "Nicolás Quiroga en su consultorio de Olivos";

function InkLine() {
  return (
    <svg className="intro-line" viewBox="0 0 780 96" fill="none" aria-hidden="true">
      <path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
        d="M2 58 C101 60 139 42 208 52 S299 73 331 43
        C354 21 341 13 324 31 C303 54 308 77 346 58
        C396 33 423 3 392 7 C354 12 308 86 360 78
        C418 69 411 15 361 26 C328 34 356 90 387 88
        C424 84 444 28 401 24 C366 21 341 61 387 64
        C432 67 469 11 434 17 C408 21 385 84 425 70
        C467 55 443 26 420 44 C397 62 436 70 472 54
        C544 22 608 63 778 45" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <PageMeta
        title="Psicólogo en Olivos y online | Lic. Nicolás Quiroga"
        description="Psicólogo UBA y psicoanalista para adultos. Consultorio en Olivos y atención online. Conocé los honorarios y consultá horarios por WhatsApp."
      />
      <Helmet>
        <meta property="og:image" content={SITE_URL + office} />
        <meta property="og:image:alt" content={alt} />
        <meta name="twitter:image" content={SITE_URL + office} />
      </Helmet>

      <section className="home-intro" aria-labelledby="interview-title">
        <div className="intro-content">
          <p className="intro-label">Psicólogo en Olivos y online</p>
          <h1 id="interview-title">Si ya le di mil vueltas, <em>¿de qué me sirve hablarlo?</em></h1>
          <InkLine />
          <p className="intro-answer">A veces, al contarlo en voz alta, escuchás algo que se te escapaba.</p>
          <div className="intro-actions">
            <WhatsAppLink placement="home_hero" aria-label="Consultar por WhatsApp">
              <span><span className="intro-verb">Consultar por </span>WhatsApp</span>
            </WhatsAppLink>
            <Link className="intro-more" to="#como-empezar">Cómo trabajo <ArrowDown size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <dl className="session-facts" aria-label="Duración y honorarios por sesión">
          <div><dt>Duración</dt><dd>40 minutos</dd></div>
          <div><dt>Argentina</dt><dd>$40.000 <small>ARS</small></dd></div>
          <div><dt>Exterior</dt><dd>USD 35</dd></div>
        </dl>
      </section>

      <section id="como-empezar" className="home-practice" aria-labelledby="practice-title">
        <img src={office} alt={alt} width="1024" height="1536" loading="lazy" />
        <div>
          <p className="home-eyebrow">Psicoanálisis para adultos</p>
          <h2 id="practice-title">Cómo trabajo</h2>
          <p>Si me decís «siempre me pasa lo mismo», te voy a preguntar por la última vez que te pasó. Podemos empezar por ahí.</p>
          <nav aria-label="Conocé a Nicolás">
            <Link to="/sobre-mi/">Sobre mí <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link to="/testimonios/" id="home-reviews">Opiniones <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>

      <section id="agenda" className="home-booking" aria-labelledby="booking-title">
        <div>
          <div>
            <h2 id="booking-title">Primera entrevista</h2>
            <p>Lunes a viernes de 9 a 21 h</p>
            <nav aria-label="Modalidades de atención">
              <Link to="/psicologo-olivos/"><MapPin size={17} aria-hidden="true" />En Olivos</Link>
              <Link to="/psicoanalisis-online/"><Video size={18} aria-hidden="true" />Online</Link>
            </nav>
          </div>
          <div id="agenda-form"><AgendaForm compact /></div>
        </div>
      </section>
    </>
  );
}
