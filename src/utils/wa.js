// One number and one set of drafts for every entry point, including static HTML.
export const phone = import.meta.env?.VITE_WHATSAPP || "5491161402223";

export function modalityForPath(pathname) {
  switch (pathname.replace(/\/+$/, "")) {
    case "/psicoanalisis-online":
      return "online";
    case "/psicologo-olivos":
    case "/ubicacion":
      return "presencial";
    default:
      return "unspecified";
  }
}

export function whatsAppDraft({ modality, period, timing } = {}) {
  const where = modality === "presencial" ? " en Olivos" : modality === "online" ? " online" : "";
  return [
    `Hola Nicolás, ¿qué horarios tenés para una primera entrevista${where}?`,
    period && `Me queda mejor la ${period.toLowerCase()} (hora de Argentina).`,
    timing,
  ].filter(Boolean).join("\n");
}

export function whatsAppURL(options) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(whatsAppDraft(options))}`;
}
