import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { SITE_URL, canonicalPath } from "../src/seo/site.js";
import { phone, modalityForPath, whatsAppURL, whatsAppDraft } from "../src/utils/wa.js";
import { checkContact, entryPoints } from "../scripts/check-contact.js";
import { argentinaFee } from "../src/content/fees.js";
import { sessionExamples } from "../src/content/sessionExamples.js";
import { featuredReview, testimonials } from "../src/content/testimonials.js";

const read = file => readFileSync("dist" + file, "utf8");
const page = path => read(path + "index.html");
const sitemap = read("/sitemap.xml");
const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]);

test("Un único destino y un borrador sin preferencias preseleccionadas", () => {
  assert.equal(phone, "5491161402223");
  assert.equal(whatsAppDraft(), "Hola Nicolás, ¿qué horarios tenés para una primera entrevista?");
  assert.equal(modalityForPath("/psicologo-olivos"), "presencial");
  assert.equal(modalityForPath("/psicoanalisis-online/"), "online");
  assert.equal(modalityForPath("/contacto/"), "unspecified");
  const link = new URL(whatsAppURL({ modality: "presencial", period: "Mañana", timing: "Por ahora solo quería consultar." }));
  assert.equal(link.origin + link.pathname, "https://wa.me/5491161402223");
  assert.equal(link.searchParams.get("text"), "Hola Nicolás, ¿qué horarios tenés para una primera entrevista en Olivos?\nMe queda mejor la mañana (hora de Argentina).\nPor ahora solo quería consultar.");
  assert.match(whatsAppDraft({ modality: "online" }), /entrevista online\?/);
});

test("La primera entrevista es accesible desde cada página de entrada sin JavaScript", () => {
  for (const path of entryPoints.keys()) checkContact(path, page(path));
  assert.match(page("/"), /id="agenda"/);
  assert.doesNotMatch(page("/sobre-mi/"), /href="\/#agenda"/);
  assert.doesNotMatch(page("/psicoanalisis-online/"), /<option value="presencial"/);
  for (const path of ["/gracias/", "/aviso-internacional/"]) assert.match(page(path), /content="noindex/);
  assert.match(read("/medicion.html"), /name="robots" content="noindex/);
});

test("La portada carga el diseño, los honorarios y el contacto antes de abrir las preferencias", () => {
  const home = page("/");
  const sheets = Array.from(home.matchAll(/<link rel="stylesheet"[^>]+href="([^"]+)"/g), m => read(m[1]));
  assert.ok(sheets.some(css => css.includes(".home-intro")));
  const intro = home.match(/<section class="home-intro".*?<\/section>/s)[0];
  for (const text of ["40 minutos", argentinaFee, "USD 35", 'href="/#como-empezar"', 'data-wa-location="home_hero"']) {
    assert.ok(intro.includes(text), text);
  }
  const booking = home.match(/<section id="agenda".*?<\/section>/s)[0];
  assert.match(booking, /data-wa-location="contact_direct".*<details[^>]*>.*data-wa-location="availability_form"/s);
  assert.doesNotMatch(booking, /<details[^>]* open/);
});

test("La portada muestra un solo ejemplo y atribuye la opinión a su fuente sin JavaScript", () => {
  const home = page("/");
  assert.equal(sessionExamples.length, 15);
  assert.equal(new Set(sessionExamples.map(item => item.thought)).size, sessionExamples.length);
  assert.ok(sessionExamples.every(item => item.question.endsWith("?")));
  assert.deepEqual(sessionExamples.filter(item => home.includes(item.thought)), [sessionExamples[0]]);
  assert.ok(home.includes(sessionExamples[0].question));

  const review = home.match(/<section id="home-reviews".*?<\/section>/s)[0];
  const { name, source, href, quote } = featuredReview;
  assert.ok(testimonials.some(item => item.name === name && item.source === source && item.quote.includes(quote)));
  for (const text of [name, source, quote, `href="${href}"`, 'href="/testimonios/"']) {
    assert.ok(review.includes(text), text);
  }
});

test("Illusioterapia tiene un relato propio y conserva las muestras de meditación", () => {
  const about = page("/sobre-mi/");
  const section = about.match(/<section id="illusioterapia".*?<\/section>/s)?.[0];
  assert.ok(section);
  for (const text of [
    "Cómo terminé grabando meditaciones para dormir",
    "Así fue que creé Illusioterapia.",
    'href="/juan-jose-tapia-fortunato-maestro-psiquiatria/"',
    'href="https://illusioterapia.com/historia.html"',
    'href="https://illusioterapia.com/"',
    'src="https://www.youtube.com/embed/IQmN2RUYNac"',
    'src="https://www.youtube.com/embed/hk6bPL0cWYg"',
  ]) assert.ok(section.includes(text), text);
  const story = page("/juan-jose-tapia-fortunato-maestro-psiquiatria/");
  assert.match(story, /con Juan José aprendí a meditar.*Por qué nombrar a un maestro/s);
  assert.match(story, /src="\/media\/nicolas-quiroga-consultorio-japones.webp"/);
  assert.doesNotMatch(story, /\/media\/lic-rodrigo-nicolas-quiroga-martinez.webp/);
});

test("Sitemap, contenido, metadatos, enlaces internos y datos estructurados", () => {
  assert.ok(urls.length >= 24);
  assert.equal(new Set(urls).size, urls.length);
  assert.equal(canonicalPath("/psicoanalista-olivos/"), "/psicologo-olivos/");
  const titles = new Set();
  for (const url of urls) {
    const path = new URL(url).pathname;
    assert.equal(SITE_URL + canonicalPath(path), url);
    const html = page(path);
    for (const amount of html.match(/\$\d{1,3}(?:\.\d{3})+/g) || []) {
      assert.equal(amount, argentinaFee, "Honorario incorrecto en " + path);
    }
    const head = html.split("</head>")[0];
    assert.ok(html.includes('data-path="' + path + '"'), path);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
    assert.doesNotMatch(head, /noindex|GTM-NZSBRN8Z/);
    assert.deepEqual(Array.from(head.matchAll(/rel="canonical" href="([^"]+)"/g), m => m[1]), [url]);
    for (const marker of ["<title ", 'name="description"', 'property="og:title"', 'property="og:description"', 'name="twitter:title"', 'name="twitter:description"']) {
      assert.equal(head.split(marker).length, 2, path + " " + marker);
    }
    titles.add(head.match(/<title[^>]*>([^<]+)<\/title>/)[1]);
    const schemas = Array.from(head.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs), m => JSON.parse(m[1]));
    assert.ok(schemas.some(s => s["@type"] === "Person" && s.telephone === "+" + phone), path);
    if (path !== "/") assert.ok(schemas.some(s => s["@type"] === "BreadcrumbList"), path);
    for (const [tag, href] of html.matchAll(/<a [^>]*href="([^"]*)"[^>]*>/g)) {
      const dest = new URL(href, url);
      if (dest.origin === SITE_URL) {
        assert.ok(urls.includes(dest.origin + dest.pathname) || existsSync("dist" + dest.pathname) && !dest.pathname.endsWith("/"), path + " → " + href);
        if (dest.hash) assert.ok(page(dest.pathname).includes('id="' + dest.hash.slice(1) + '"'), href);
      }
      if (dest.hostname === "wa.me") {
        assert.equal(dest.pathname, "/" + phone);
        if (dest.searchParams.has("text")) assert.match(tag, /data-wa-location="\w+"/);
      }
    }
    for (const [, file] of html.matchAll(/(?:src|href)="(\/(?:assets|media)\/[^"]+)"/g)) {
      assert.ok(existsSync("dist" + file), file);
    }
  }
  assert.equal(titles.size, urls.length);
});

test("Todas las páginas del sitemap se alcanzan desde la portada sin JavaScript", () => {
  const paths = new Set(urls.map(url => new URL(url).pathname));
  const reached = new Set(["/"]);
  for (const path of reached) {
    for (const [, href] of page(path).matchAll(/<a [^>]*href="([^"]+)"/g)) {
      const url = new URL(href, SITE_URL + path);
      if (url.origin === SITE_URL && paths.has(url.pathname)) reached.add(url.pathname);
    }
  }
  assert.deepEqual(reached, paths);
});

test("Los servicios enlazan al profesional y el consultorio sin inventar una dirección", () => {
  for (const path of ["/psicologo-olivos/", "/psicoanalisis-online/"]) {
    const schemas = Array.from(page(path).matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs), m => JSON.parse(m[1]));
    const practice = schemas.find(item => item["@type"] === "LocalBusiness");
    const service = schemas.find(item => item["@type"] === "Service");
    assert.equal(practice.address.addressLocality, "Olivos");
    assert.ok(!practice.geo && !practice.address.streetAddress);
    assert.equal(service["@id"], SITE_URL + path + "#service");
    assert.ok(practice.makesOffer.some(offer => offer.itemOffered["@id"] === service["@id"]));
    assert.equal(service.provider["@id"], schemas.find(item => item["@type"] === "Person")["@id"]);
  }
});
