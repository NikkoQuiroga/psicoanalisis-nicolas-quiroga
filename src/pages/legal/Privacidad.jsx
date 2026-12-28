import PageMeta from "../../components/PageMeta.jsx";
import { phone as WHATS } from "../../utils/wa.js";
// src/pages/legal/Privacidad.jsx
import React from "react";

const EMAIL = import.meta.env.VITE_CONTACT_EMAIL || "lic.nicolasquiroga@outlook.com";

export default function Privacidad() {
  return (
    <>
      <PageMeta
        title="Política de privacidad — Nicolás Quiroga"
        description="Cómo trato tus datos personales en este sitio y durante el contacto inicial."
      />

      <section className="mx-auto w-full max-w-3xl px-5 py-10">
        <h1 className="h-serif text-3xl font-semibold">Política de privacidad</h1>
        <p className="mt-2 text-sm text-sumi/70">
          Última actualización: 14 de diciembre de 2026. Responsable del tratamiento:
          <strong> Nicolás Quiroga (Psicólogo, M.N. 59.272)</strong>.
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-sumi/80">
          <section>
            <h2 className="font-medium text-sumi">1) Qué datos recolecto</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Los datos que elegís compartir al enviar un mensaje por correo o WhatsApp.</li>
              <li>El selector de horarios prepara un borrador en tu navegador. El sitio no guarda tus preferencias. Al abrir WhatsApp se comparte el borrador con ese servicio. Solo lo recibo si tocás Enviar.</li>
              <li>Datos de navegación y cookies de medición de Google Analytics y Meta Pixel. Mido las visitas, el desplazamiento por la página, la visualización de la agenda, la apertura de preferencias y los clics de contacto. Estos eventos no incluyen horarios ni el texto del mensaje.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-medium text-sumi">2) Para qué los uso</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Responder tu consulta y coordinar una primera sesión.</li>
              <li>Mejorar el sitio (estadísticas agregadas).</li>
            </ul>
          </section>

          <section>
            <h2 className="font-medium text-sumi">3) Base legal y consentimiento</h2>
            <p>
              El tratamiento se basa en tu <strong>consentimiento</strong> al escribirme por correo o WhatsApp.
              Podés revocarlo en cualquier momento solicitando la eliminación de tus datos.
            </p>
          </section>

          <section>
            <h2 className="font-medium text-sumi">4) Conservación</h2>
            <p>
              Los datos de contacto del <em>pre-encuentro</em> se conservan el tiempo necesario para coordinar o descartar la
              sesión inicial. No se almacenan <strong>historias clínicas</strong> en este sitio.
            </p>
          </section>

          <section>
            <h2 className="font-medium text-sumi">5) Destinatarios y terceros</h2>
            <p>
              Los mensajes que envíes por <strong>WhatsApp</strong> se cursan por los servicios de Meta Platforms; el
              tratamiento puede realizarse fuera de Argentina. Las mediciones de uso del sitio las realiza Google (GA4) y
              Meta (Pixel). No vendo ni cedo tus datos.
            </p>
          </section>

          <section>
            <h2 className="font-medium text-sumi">6) Derechos</h2>
            <p>
              Podés ejercer <strong>acceso, rectificación y supresión</strong> de tus datos escribiendo a{" "}
              <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> o por WhatsApp al{" "}
              <a className="underline" href={`https://wa.me/${WHATS}`} target="_blank" rel="noreferrer">
                +{WHATS}
              </a>.
            </p>
          </section>

          <section>
            <h2 className="font-medium text-sumi">7) Cookies</h2>
            <p>
              Uso cookies esenciales para el funcionamiento del sitio y cookies de medición para entender su uso. Podés
              bloquearlas desde tu navegador si preferís.
            </p>
          </section>

          <section>
            <h2 className="font-medium text-sumi">8) Contacto</h2>
            <p>
              Email: <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> · WhatsApp:{" "}
              <a className="underline" href={`https://wa.me/${WHATS}`} target="_blank" rel="noreferrer">
                +{WHATS}
              </a>
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
