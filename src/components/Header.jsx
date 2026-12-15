import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink.jsx";

const items = [
  ["Inicio", "/"],
  ["Psicólogo en Olivos", "/psicologo-olivos/"],
  ["Online", "/psicoanalisis-online/"],
  ["Sobre mí", "/sobre-mi/"],
  ["Contacto", "/contacto/"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const olivos = pathname.replace(/\/+$/, "") === "/psicologo-olivos";
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header id="site-header" className={olivos ? "office-header" : ""} onKeyDown={event => {
      if (event.key === "Escape") {
        setOpen(false);
        event.currentTarget.querySelector("button").focus();
      }
    }}>
      <div className="site-bar">
        <Link to="/" className="site-identity" onClick={() => setOpen(false)}>
          <picture>
            {olivos && <source media="(max-width: 767px)" srcSet="/media/consultorio-psicoanalisis-olivos-divan.webp" />}
            <img src="/media/nicolas-quiroga-estudio-clinico.webp" alt="" width="70" height="70" />
          </picture>
          <span>
            <strong>Lic. Nicolás Quiroga</strong>
            Psicólogo UBA · Psicoanalista<br />M.N. 59.272
            {olivos && <span className="mt-1 block font-semibold text-moss md:hidden">Olivos, Vicente López</span>}
          </span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-5 text-sm lg:flex">
          {items.map(([label, href]) => <NavLink key={href} to={href}>{label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-3">
          <WhatsAppLink placement="header" className="hidden min-h-11 items-center gap-2 rounded-full bg-sumi px-5 py-2.5 text-sm font-semibold text-white hover:bg-moss md:inline-flex">WhatsApp</WhatsAppLink>
          <button className="js-only grid size-11 place-items-center rounded-full border border-black/15 lg:hidden"
            type="button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Principal móvil" className="border-t border-black/10 px-5 py-2 text-base lg:hidden">
          {items.map(([label, href]) => (
            <NavLink key={href} to={href} className="block py-3" onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
