import WhatsAppLink from "../components/WhatsAppLink.jsx";
import React from "react";
import { Helmet } from "@dr.pogodin/react-helmet";

export default function Gracias() {
  return (
    <>
      <Helmet>
        <title>Contacto por WhatsApp — Nicolás Quiroga</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="mx-auto w-full max-w-3xl px-5 py-10 text-center">
        <h1 className="h-serif text-3xl font-semibold">Tu mensaje por WhatsApp</h1>
        <p className="mt-2 text-sumi/75">
          Si todavía no enviaste el mensaje, podés abrir WhatsApp, editar el texto y tocar Enviar.
        </p>
        <div className="mt-5"><WhatsAppLink placement="contact_direct" /></div>
      </section>
    </>
  );
}
