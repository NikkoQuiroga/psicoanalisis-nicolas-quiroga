import PageMeta from "../components/PageMeta.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";
import { SITE_URL } from "../seo/site.js";
import React from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  GraduationCap,
  MapPin,
  Waves,
} from "lucide-react";
import { storyList } from "../content/professionalStories.js";

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
const academicWorkUrl =
  "https://www.aacademica.org/jornadas.psicopatologia.30.aniversario/101";

const profiles = [
  ["Psychology Today", "https://www.psychologytoday.com/profile/1783533"],
  ["Doctoralia", "https://www.doctoraliar.com/nicolas-quiroga/psicologo/olivos"],
  ["BuscoPsi", "https://buscopsi.com/psicologo/nicolas-quiroga/"],
  ["LinkedIn", "https://www.linkedin.com/in/lic-nicolas-quiroga/"],
  [
    "Psicólogos Buenos Aires",
    "https://psicologosbuenosaires.com/nicolas-quiroga-psicoanalista-clinico-para-sobrepensamiento-y-ansiedad-2144",
  ],
];

const japanCards = [
  {
    src: "/media/minobu-templo-ceremonia.webp",
    title: "Shukubo en Minobu",
    text: "Dormir en un templo no tuvo para mí el tono de una postal espiritual. Fue más bien entrar en otro ritmo: levantarse temprano, caminar, escuchar, repetir.",
  },
  {
    src: "/media/minobu-peregrinacion-bosque.webp",
    title: "El cuerpo en la práctica",
    text: "En Minobu entendí algo sencillo y difícil: no todo se ordena pensando más. A veces el cuerpo llega antes que la explicación.",
  },
  {
    src: "/media/minobu-jardin-koi.webp",
    title: "Atención sin consigna",
    text: "Ese recorrido vuelve en mi trabajo como una sensibilidad: sostener una pausa, no correr a cerrar, dejar que algo tome forma.",
  },
];

const meditations = [
  {
    title: "Meditación guiada para dormir",
    href: "https://youtu.be/IQmN2RUYNac",
    embed: "https://www.youtube.com/embed/IQmN2RUYNac",
  },
  {
    title: "Meditación para dejar de sobrepensar",
    href: "https://youtu.be/hk6bPL0cWYg",
    embed: "https://www.youtube.com/embed/hk6bPL0cWYg",
  },
];

export default function SobreMi() {
  const site = SITE_URL;
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${site}/sobre-mi/#profile-page`,
    url: `${site}/sobre-mi/`,
    name: "Sobre Nicolás Quiroga — Psicólogo y psicoanalista clínico",
    description:
      "Perfil, formación y relatos personales de Nicolás Quiroga, psicólogo en Olivos y psicoanalista clínico especializado en sobrepensamiento.",
    inLanguage: "es-AR",
    mainEntity: {
      "@type": "Person",
      "@id": `${site}/sobre-mi/#nicolas-quiroga`,
      name: "Nicolás Quiroga",
      alternateName: "Rodrigo Nicolás Quiroga Martínez",
      jobTitle: "Psicólogo y psicoanalista clínico",
      identifier: "M.N. 59.272",
      url: `${site}/sobre-mi/`,
      image: `${site}/media/nicolas-quiroga-estudio-clinico.webp`,
    },
  };

  return (
    <>
      <PageMeta
        title="Sobre mí — Nicolás Quiroga, psicólogo en Olivos"
        description="Soy Nicolás Quiroga, psicólogo egresado de la UBA. Mi orientación clínica es el psicoanálisis lacaniano. Atiendo a adultos en Olivos y online."
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(profileSchema)}</script>
      </Helmet>

      <section className="relative overflow-hidden border-b border-black/10 bg-[#F1E9DC]">
        <img
          src="/media/suminagashi-fondo-960.webp" fetchPriority="low"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.07] mix-blend-multiply"
        />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[0.85fr_1.15fr] md:items-center md:py-16">
          <div className="overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-soft">
            <img
              src="/media/nicolas-quiroga-estudio-clinico.webp"
              alt="Nicolás Quiroga en su estudio"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-sumi/55">Sobre mí</p>
            <h1 className="h-serif mt-3 text-4xl font-semibold leading-tight md:text-6xl">
              Nicolás Quiroga
            </h1>
            <p className="mt-3 text-lg text-sumi/75">
              Psicólogo · Psicoanalista clínico · M.N. 59.272
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-sumi/65">
              <MapPin className="h-4 w-4" />
              Consultorio en Vicente López y atención online
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-sumi/75">
              Conocí el sobrepensamiento antes de estudiarlo. Me interesó especialmente
              una pregunta que hoy vuelve en el consultorio. ¿Por qué podemos entender
              tan bien lo que nos pasa y, aun así, volver a hacer lo mismo?
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 md:py-16">
        <div className="grid gap-10 md:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-sumi/55">Clínica</p>
            <h2 className="h-serif mt-2 text-3xl font-semibold md:text-5xl">
              Qué escucho cuando alguien me consulta
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-sumi/78">
            <p>
              Si me contás que te cuesta tomar decisiones, me interesa conocer la última
              que te costó. Quizás sabías qué querías hacer y te frenaba pensar en cómo
              se lo ibas a decir a alguien.
            </p>
            <p>
              Trabajo desde el psicoanálisis. Escucho, pregunto y a veces te señalo
              una palabra o una situación que vuelve en momentos distintos de tu
              historia. Podemos detenernos ahí y ver qué sentido tiene para vos.
            </p>
            <p>
              En una primera entrevista también hay lugar para tus preguntas.
              Si algo de mi forma de trabajar te genera dudas, podemos hablarlo.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-black/10 bg-[#F1E9DC]">
        <img
          src="/media/suminagashi-fondo-960.webp" fetchPriority="low"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.055] mix-blend-multiply"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-10 md:py-16">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.24em] text-sumi/55">Mi recorrido</p>
            <h2 className="h-serif mt-2 text-3xl font-semibold md:text-5xl">
              No llegué al psicoanálisis por el camino más directo.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-sumi/72">
              Estas cuatro historias cuentan el origen de mi orientación clínica: una
              experiencia personal de sobrepensamiento, el encuentro con un maestro,
              el rechazo inicial del psicoanálisis y una búsqueda que me llevó hasta
              el monte Minobu, en Japón.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {storyList.map((story, index) => (
              <motion.article
                key={story.path}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group overflow-hidden rounded-3xl border border-black/10 bg-white/75"
              >
                <Link to={story.path} className="grid h-full sm:grid-cols-[11rem_1fr]">
                  <img
                    src={story.image}
                    alt=""
                    loading="lazy"
                    className="h-48 w-full object-cover transition duration-500 group-hover:scale-[1.025] sm:h-full"
                  />
                  <div className="flex flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sumi/50">
                      {story.label}
                    </p>
                    <h3 className="h-serif mt-2 text-2xl font-semibold leading-tight">
                      {story.shortTitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-sumi/62">
                      {story.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold">
                      Leer la historia
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-black/10 bg-white/60">
        <img
          src="/media/suminagashi-fondo-960.webp" fetchPriority="low"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.045] mix-blend-multiply"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-10 md:py-16">
          <div className="mb-6 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.24em] text-sumi/55">
              Mindfulness, meditación y budismo
            </p>
            <h2 className="h-serif mt-2 text-3xl font-semibold md:text-5xl">
              Cómo llegó la meditación a mi trabajo
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-sumi/70 md:text-base">
              Llegué por el cuerpo, por la respiración y por la
              pregunta de qué pasa cuando alguien ya entendió demasiado y aun así no
              puede descansar. Mindfulness y meditación entran en mi clínica desde
              ahí, como recursos posibles, nunca como mandato de serenidad.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {japanCards.map((card) => (
              <article key={card.src} className="overflow-hidden rounded-2xl border border-black/10 bg-white/70">
                <img src={card.src} alt={card.title} loading="lazy" className="h-56 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sumi/65">{card.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 md:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: GraduationCap,
              title: "Formación",
              text: "Lic. en Psicología por la Universidad de Buenos Aires. Posgrado en Psicoanálisis Lacaniano en ALEF.",
            },
            {
              icon: Waves,
              title: "Mindfulness y meditación",
              text: "Posgrado en Mindfulness, Meditación y Respiración Consciente (EESH - 2017).",
            },
            {
              icon: BookOpen,
              title: "Producción académica",
              text: "Participación en jornadas de Psicopatología Cátedra II - UBA, con trabajo disponible en Acta Académica.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-black/10 bg-white/70 p-5"
            >
              <Icon className="h-5 w-5 text-moss" />
              <h2 className="mt-3 font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-sumi/65">{text}</p>
            </motion.article>
          ))}
        </div>
        <a
          href={academicWorkUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium transition hover:bg-sumi hover:text-white"
        >
          Ver publicación académica
          <ExternalLink className="h-4 w-4" />
        </a>
      </section>

      <section id="illusioterapia" aria-labelledby="illusioterapia-titulo" className="relative overflow-hidden border-y border-black/10 bg-[#F1E9DC]">
        <img
          src="/media/suminagashi-fondo-960.webp" fetchPriority="low"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.075] mix-blend-multiply"
        />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-10 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-sumi/55">Illusioterapia</p>
            <h2 id="illusioterapia-titulo" className="h-serif mt-2 text-3xl font-semibold md:text-5xl">
              Cómo terminé grabando meditaciones para dormir
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-sumi/75">
              <p>
                Una noche, allá por 2011, volviendo del consultorio de{" "}
                <Link to="/juan-jose-tapia-fortunato-maestro-psiquiatria/" className="font-medium underline underline-offset-4">
                  Juan José Tapia Fortunato
                </Link>, me propuse dejar de fumar.
              </p>
              <p>
                En esa época estudiaba Psicología y trabajaba con Juan José.
                Con él había aprendido a meditar. Me acuerdo de un ejercicio en el que,
                mientras lo escuchabas, ibas recorriendo con la atención el cuerpo,
                de los pies a la cabeza. Y se me ocurrió que podía grabar algo parecido
                para escucharlo yo cuando me agarraran ganas de fumar.
              </p>
              <p>
                Bueno, si era para escucharlo yo, ¿qué hacía en YouTube?
              </p>
              <p>
                A esa altura ya se me había ocurrido armar todo un programa para dejar
                de fumar. Grabé un par de meditaciones y las subí. Una de ellas, la que
                había hecho para calmar un poco la ansiedad y la angustia de dejar el
                cigarrillo, en un mes, un mes y medio, tuvo un millón de reproducciones.
              </p>
              <p>
                YouTube me invitó a monetizar el canal y yo todavía tenía que pensar
                cómo se iba a llamar. Así fue que creé Illusioterapia.
              </p>
              <p>
                ¿Y la música? Ya estaba ahí, de fondo, mientras yo hablaba. Mucha gente
                me escribía para contarme cuánto se había relajado con esa meditación.
                Entonces empecé a subir también la música sola, sin mi voz, para
                relajarse, para dormir. Y de a poco fui dejando de lado el programa
                para dejar de fumar.
              </p>
              <p>
                Cada tanto, en un video que subí en 2017, alguien me cuenta que cuando empezó
                a escuchar esa música iba al colegio y que ahora está en la universidad
                y la sigue escuchando. A mí me cuesta hacerme una idea de lo que es un
                millón de reproducciones. Pero ahí caigo en la cuenta de que,
                durante todos esos años, esa persona se fue a dormir con la misma música.
              </p>
            </div>
            <div className="mt-6 flex flex-col items-start gap-3 text-sm font-medium">
              <a href="https://illusioterapia.com/historia.html" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline underline-offset-4">
                Cómo fue que terminé haciendo música para dormir
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a href="https://illusioterapia.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline underline-offset-4">
                Escuchar la música de esta noche
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {meditations.map((item) => (
              <article key={item.href} className="overflow-hidden rounded-2xl border border-black/10 bg-white/80 shadow-sm">
                <iframe
                  title={item.title}
                  src={item.embed}
                  loading="lazy"
                  className="aspect-video w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
                <div className="flex items-center justify-between gap-3 p-4">
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 text-xs font-semibold underline underline-offset-4"
                  >
                    YouTube
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-[0.72fr_1.28fr]">
          <div className="rounded-3xl border border-black/10 bg-white/75 p-6">
            <h2 className="font-semibold">Recorrido</h2>
            <p className="mt-2 text-sm leading-relaxed text-sumi/70">
              Me recibí de psicólogo en la UBA. Mi orientación clínica es el psicoanálisis lacaniano.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-sumi/70">
              El trabajo en análisis lleva tiempo. Cuando el malestar apremia, a veces
              propongo una práctica de mindfulness o de meditación como recurso
              complementario para buscar un alivio más inmediato.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-sumi/70">
              En Japón, a través de la práctica budista, descubrí en mi propia experiencia
              algo que el psicoanálisis llama la falta estructural. Por más que uno consiga
              lo que desea, siempre queda algo por desear.
            </p>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white/75 p-6">
            <h2 className="font-semibold">Perfiles profesionales</h2>
            <p className="mt-2 text-sm leading-relaxed text-sumi/70">
              Referencias externas donde figura mi práctica clínica, reseñas y perfiles
              públicos vinculados al consultorio.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {profiles.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-sumi/75 transition hover:bg-sumi hover:text-white"
                >
                  {label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12 md:pb-16">
        <div className="rounded-3xl border border-gold/30 bg-gold/5 p-6 text-center">
          <p className="text-sumi/80 font-medium">¿Te gustaría que conversemos?</p>
          <p className="mt-1 text-sm text-sumi/60">
            Para empezar, podés preguntarme qué horarios hay. Lo que te pasa podemos hablarlo en la entrevista.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <WhatsAppLink placement="about_footer" />
            <Link
              to="/sobrepensamiento-overthinking/"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium"
            >
              Sobrepensamiento
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
