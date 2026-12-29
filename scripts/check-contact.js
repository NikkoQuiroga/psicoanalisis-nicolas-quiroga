import assert from "node:assert/strict";
import { argentinaFee } from "../src/content/fees.js";
import { SITE_URL } from "../src/seo/site.js";
import { modalityForPath, whatsAppURL } from "../src/utils/wa.js";

export const entryPoints = new Map([
  ["/", "home_hero"],
  ["/psicologo-olivos/", "olivos_hero"],
  ["/psicoanalisis-online/", "online_hero"],
  ["/contacto/", "contact_direct"],
  ["/sobre-mi/", "about_footer"],
]);

export function checkContact(route, html) {
  if (["/", "/psicologo-olivos/", "/psicoanalisis-online/"].includes(route)) {
    const fees = html.split("</head>").pop().match(/\$\d{1,3}(?:\.\d{3})+/g) || [];
    assert.deepEqual([...new Set(fees)], [argentinaFee], "Revisar honorarios en " + route);
  }
  const placement = entryPoints.get(route);
  const links = Array.from(html.matchAll(/<a\s[^>]*>/g), match => match[0]);
  const contact = links.filter(tag => tag.includes('data-wa-location="' + placement + '"'));
  const modality = modalityForPath(route);
  const draft = whatsAppURL({ modality });
  assert.ok(html.includes('data-path="' + route + '"'), 'Falta la página estática de ' + route);
  assert.ok(html.includes('rel="canonical" href="' + SITE_URL + route + '"'), 'Canónica incorrecta en ' + route);
  assert.equal(contact.length, 1, 'Revisar el botón ' + placement + ' de ' + route);
  assert.ok(contact[0].includes('href="' + draft + '"'), 'Revisar el número y el borrador de ' + route);
  assert.ok(contact[0].includes('data-wa-modality="' + modality + '"'), 'Modalidad incorrecta en ' + route);
}
