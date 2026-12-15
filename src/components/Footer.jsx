import React from "react";
import { Link, useLocation } from "react-router-dom";

const additionalLinks = [
  ["Psicólogo en Olivos", "/psicologo-olivos/"],
  ["Psicoanálisis online", "/psicoanalisis-online/"],
  ["Sobre mí", "/sobre-mi/"],
  ["Sobrepensamiento", "/sobrepensamiento-overthinking/"],
  ["No puedo apagar la cabeza", "/no-puedo-apagar-la-cabeza/"],
  ["Textos clínicos", "/blog/"],
  ["Términos y condiciones", "/legal/terminos-y-condiciones/"],
  ["Consentimiento informado", "/legal/consentimiento-informado/"],
];

export default function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="border-t border-black/10 bg-white/60">
      <div className="mx-auto max-w-5xl px-4 py-5 text-center text-sm text-sumi/80">
        <nav aria-label="Información" className="flex flex-wrap items-center justify-center gap-x-5 md:gap-x-8">
          <Link className="py-3 hover:underline" to="/faq/">Preguntas frecuentes</Link>
          <Link className="py-3 hover:underline" to="/contacto/">Contacto</Link>
          <Link className="py-3 hover:underline" to="/legal/politica-de-privacidad/">Privacidad</Link>
        </nav>
        <details key={pathname}>
          <summary className="mx-auto w-fit py-3 font-semibold text-moss">Más enlaces</summary>
          <nav aria-label="Otras páginas" className="grid gap-x-6 py-2 sm:grid-cols-2 md:grid-cols-4">
            {additionalLinks.map(([label, href]) => (
              <Link key={href} className="py-3 hover:underline" to={href}>{label}</Link>
            ))}
          </nav>
        </details>
        <p className="mt-3 text-xs text-sumi/65" suppressHydrationWarning>
          © {new Date().getFullYear()} Nicolás Quiroga · M.N. 59.272
        </p>
      </div>
    </footer>
  );
}
