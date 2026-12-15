import { SITE_URL } from "../seo/site.js";

const measurementId = "G-V9C2QBKL0X";
const pixelId = "857300384002896";
const pages = new Map([
  ["/", "Inicio"],
  ["/psicologo-olivos/", "Olivos"],
  ["/psicoanalisis-online/", "Online"],
  ["/contacto/", "Contacto"],
  ["/ubicacion/", "Ubicación"],
  ["/sobre-mi/", "Sobre mí"],
  ["/faq/", "Preguntas frecuentes"],
  ["/testimonios/", "Opiniones"],
]);

export function pageInfo(path) {
  const pathOnly = path.split(/[?#]/)[0].replace(/\/+$/, "") + "/";
  const group = pages.has(pathOnly) ? pathOnly : pathOnly.startsWith("/blog/") ? "/blog/" : "/otras/";
  return {
    page_location: SITE_URL + group,
    page_title: pages.get(group) || (group === "/blog/" ? "Textos" : "Otras páginas"),
  };
}

// Keep only a referring origin. Never copy search terms, full URLs or fragments.
export function referralOrigin(referrer) {
  if (!referrer) return "";
  try {
    const url = new URL(referrer);
    return ["https:", "http:"].includes(url.protocol) ? url.origin + "/" : "";
  } catch {
    return "";
  }
}

let sendEvent;
let previousPath;
let pageReferrer;

// The published Google stream automatically monitors history and outbound URLs.
// Run the tags in a separate document with no links, inputs or route changes.
// Only the allowlisted event properties below cross into that document.
export function startMeasurement() {
  if (window.location.origin !== SITE_URL || sendEvent) return;
  const frame = document.createElement("iframe");
  // A display:none frame has zero scroll height, which can generate an
  // artificial 90% scroll on load in GA's enhanced measurement.
  frame.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;border:0;visibility:hidden;pointer-events:none";
  frame.tabIndex = -1;
  frame.setAttribute("aria-hidden", "true");
  frame.title = "Medición de visitas";
  frame.referrerPolicy = "no-referrer";
  frame.src = "/medicion.html";
  const queue = [];
  sendEvent = (...args) => queue.push(args);
  frame.addEventListener("load", () => {
    const target = frame.contentWindow;
    if (!target?.recordVisitEvent) {
      sendEvent = undefined;
      queue.length = 0;
      return;
    }
    sendEvent = target.recordVisitEvent;
    for (const args of queue) sendEvent(...args);
    queue.length = 0;
  }, { once: true });
  document.body.append(frame);

  function onContact(event) {
    if (event.button !== 0 && event.button !== 1) return;
    const link = event.target.closest?.("a[data-wa-location]");
    if (!link || new URL(link.href).hostname !== "wa.me") return;
    sendEvent?.("whatsapp_click", {
      ...pageInfo(window.location.pathname),
      page_referrer: pageReferrer,
      location: link.dataset.waLocation,
      modality: link.dataset.waModality || "unspecified",
    });
  }
  document.addEventListener("click", onContact, true);
  document.addEventListener("auxclick", onContact, true);
  trackPage(window.location.pathname);
}

export function trackPage(pathname) {
  const path = pathname.replace(/\/+$/, "") + "/";
  if (!sendEvent || previousPath === path || path === "/psicoanalista-olivos/") return;
  pageReferrer = previousPath ? pageInfo(previousPath).page_location : referralOrigin(document.referrer);
  previousPath = path;
  sendEvent("page_view", { ...pageInfo(path), page_referrer: pageReferrer }, measurementId, pixelId);
}
