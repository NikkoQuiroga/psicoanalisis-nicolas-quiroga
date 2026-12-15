export const testimonials = [
  {
    name: "Jacqueline",
    source: "BuscoPsi",
    href: "https://buscopsi.com/psicologo/nicolas-quiroga/",
    quote:
      "Nicolás es un analista muy avispado con intervenciones muy certeras. Viniendo de una tradición familiar de psicoanalistas soy una mujer muy exigente en relación a ello y realmente un hallazgo haberlo encontrado !!",
  },
  {
    name: "P.",
    source: "BuscoPsi",
    href: "https://buscopsi.com/psicologo/nicolas-quiroga/",
    quote: "Un excelente profesional. El unico que supo escucharme diria.",
  },
  {
    name: "Alfonso",
    source: "BuscoPsi",
    href: "https://buscopsi.com/psicologo/nicolas-quiroga/",
    quote:
      "Llegué con la cabeza tomada por exceso de análisis, la presion y la responsabilidad de decidir todo el tiempo. Tuve coachs y otros psicologos, pero Nicolás me ayudó a ordenar ese ruido desde un trabajo profundo, serio y muy humanizante. Pienso que es un espacio para entender para quién pensaba tanto y como dejar de quedar atrapado en eso.",
  },
  {
    name: "Juan Pablo",
    source: "BuscoPsi",
    href: "https://buscopsi.com/psicologo/nicolas-quiroga/",
    quote:
      "Las primeras sesiones estuve un poco reacio, nunca había hecho terapia era como de loco para mi familia. A medida que fue pasando el tiempo me empece a dar cuenta de que \"loco\" tocaba un lugar muy importante en mi vida. No me había dado cuenta que siempre me trataron de loco. Siempre hice \"locuras\". Fueron pasando los meses de terapia con el dr. Nicolás y algo empezó a cambiar, me empece a sentir libre, menos pesado, menos loco. Ahora estamos en una pausa y me tomé el tiempo para hacer esta reseña porque realmente se los recomiendo pues estoy muy agradecido.",
  },
  {
    name: "Francisca",
    source: "Doctoralia",
    href: "https://www.doctoraliar.com/nicolas-quiroga/psicologo/olivos",
    quote:
      "Un espacio muy cuidado el de Nicolás. Siempre estuve tomada por exceso de pensamiento, me recomendo una interconsulta con una colega psiquiatra y entre los dos por primera vez en mucho tiempo me siento bien. Gracias Nico!!!",
  },
  {
    name: "S.",
    source: "Doctoralia",
    href: "https://www.doctoraliar.com/nicolas-quiroga/psicologo/olivos",
    quote:
      "Siempre supe que había algo que me costaba auqnue siempre me fue bien. En el colegio, en la Universidad, en el trabajo. Siempre bien. Eso que me costaba fue lo que me llevó al psicoanálisis y súper recomiendo el espacio de Nicolás. Muchas gracias.",
  },
];

// Public profiles checked on 2026-11-20. Keep platform scores separate.
export const reviewProfiles = [
  { name: "BuscoPsi", rating: "5/5", count: "4 reseñas", href: "https://buscopsi.com/psicologo/nicolas-quiroga/" },
  { name: "Doctoralia", rating: "5/5", count: "2 opiniones", href: "https://www.doctoraliar.com/perfil/nicolas-quiroga#profile-reviews" },
];
export const featuredReview = {
  name: "Francisca", source: "Doctoralia", href: reviewProfiles[1].href,
  quote: "Un espacio muy cuidado el de Nicolás.",
};
export const reviewHighlights = [
  { name: "P.", source: "BuscoPsi", href: reviewProfiles[0].href, quote: "Un excelente profesional. El unico que supo escucharme diria." },
  featuredReview,
  { name: "Jacqueline", source: "BuscoPsi", href: reviewProfiles[0].href, quote: "Nicolás es un analista muy avispado con intervenciones muy certeras." },
];
