import { test } from "node:test";
import assert from "node:assert/strict";
import { pageInfo, referralOrigin, startMeasurement, trackPage } from "../src/analytics/events.js";
import { SITE_URL } from "../src/seo/site.js";

test("Las rutas de lectura y los parámetros privados quedan fuera de los eventos", () => {
  assert.deepEqual(pageInfo("/contacto?nombre=prueba#agenda"), { page_title: "Contacto", page_location: SITE_URL + "/contacto/" });
  assert.equal(pageInfo("/blog/insomnio-las-3-de-la-manana/").page_location, SITE_URL + "/blog/");
  assert.equal(pageInfo("/no-puedo-apagar-la-cabeza/").page_location, SITE_URL + "/otras/");
  assert.equal(referralOrigin("https://www.google.com/search?q=prueba"), "https://www.google.com/");
  assert.equal(referralOrigin("mal formado"), "");
  assert.equal(referralOrigin("mailto:test@example.org"), "");
});

test("Una vista por cambio de página y un solo whatsapp_click aun si la etiqueta tarda en cargar", () => {
  const events = [];
  const handlers = {};
  const frame = {
    contentWindow: { recordVisitEvent: (...args) => events.push(args) },
    addEventListener: (key, fn) => { handlers[key] = fn; },
    setAttribute() {}, style: {},
  };
  globalThis.window = { location: new URL("http://localhost:5173/") };
  globalThis.document = {
    referrer: "https://www.google.com/search?q=prueba",
    createElement: () => frame,
    addEventListener: (key, fn) => { handlers[key] = fn; },
    body: { append() {} },
  };
  try {
    startMeasurement();
    assert.equal(frame.src, undefined);
    window.location = new URL(SITE_URL + "/?nombre=prueba");
    startMeasurement();
    startMeasurement();
    trackPage("/");
    assert.equal(frame.src, "/medicion.html");
    const link = { href: "https://wa.me/5491161402223?text=privado", dataset: { waLocation: "home_hero", waModality: "unspecified" } };
    const target = { closest: () => link };
    handlers.click({ button: 0, target });
    handlers.auxclick({ button: 2, target });
    assert.equal(events.length, 0);
    handlers.load();
    trackPage("/psicologo-olivos");
    trackPage("/psicologo-olivos/");
    assert.deepEqual(events.map(e => e[0]), ["page_view", "whatsapp_click", "page_view"]);
    assert.equal(events[1][1].location, "home_hero");
    assert.equal(events[1][1].modality, "unspecified");
    assert.equal(events[2][1].page_referrer, SITE_URL + "/");
    assert.doesNotMatch(JSON.stringify(events), /prueba|privado|wa\.me|61402223/);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});
