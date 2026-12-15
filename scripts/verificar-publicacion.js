// Read-only checks. Never execute the site scripts or follow a WhatsApp link.
import process from "node:process";
import assert from "node:assert/strict";
import { SITE_URL } from "../src/seo/site.js";
import { entryPoints, checkContact } from "./check-contact.js";

async function read(path) {
  const url = new URL(path, SITE_URL);
  assert.equal(url.origin, SITE_URL);
  const response = await fetch(url, {
    redirect: "manual",
    headers: { "Cache-Control": "no-cache" },
    signal: AbortSignal.timeout(15000),
  });
  assert.equal(response.status, 200, path + " devolvió HTTP " + response.status);
  return response.text();
}

async function verify() {
  const home = await read("/");
  if (!home.includes('data-wa-location="home_hero"') || !home.includes("Si ya le di mil vueltas")) {
    console.log("Todavía no se ve la nueva portada de primera entrevista en el dominio.");
    process.exitCode = 2;
    return;
  }
  const sitemap = await read("/sitemap.xml");
  for (const route of entryPoints.keys()) {
    const html = route === "/" ? home : await read(route);
    checkContact(route, html);
    assert.ok(sitemap.includes("<loc>" + SITE_URL + route + "</loc>"), "Falta en sitemap " + route);
    console.log("OK", route);
  }
  const measurement = await read("/medicion.html");
  assert.ok(measurement.includes("recordVisitEvent") && measurement.includes("noindex"), "Revisar medicion.html");
  const bundle = home.match(/<script [^>]*src="(\/assets\/index-[^"]+\.js)"/)?.[1];
  assert.ok(bundle, "No se encontró el script principal");
  const js = await read(bundle);
  assert.ok(js.includes("whatsapp_click") && js.includes("/medicion.html"), "Revisar la versión del JavaScript");
  console.log("Versión publicada. Contacto y recursos de medición presentes. Esta prueba no envía mensajes ni eventos.");
}

verify().catch(error => {
  console.error("No se pudo validar la publicación.", error.message, error.cause?.code || "");
  process.exitCode = 1;
});
