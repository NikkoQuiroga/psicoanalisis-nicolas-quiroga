import { argentinaFee } from "./fees.js";

// Shared by the visible FAQ and its generated HTML / structured data.
export const faqCategories = [
  {
    label: "Primera entrevista",
    items: [
      {
        q: "¿Tengo que saber qué me pasa antes de consultar?",
        a: "No hace falta que vengas con una explicación preparada. Podés contar una preocupación concreta o decirme que no estás bien y no sabés por qué. Empezamos con lo que puedas contar y vamos conversando.",
      },
      {
        q: "¿Cómo es la primera entrevista?",
        a: "Conversamos sobre lo que te trae, desde cuándo te pasa y cómo afecta tu vida. Podés preguntar por mi forma de trabajar y contar si ya hiciste terapia. También acordamos modalidad, honorarios y cómo seguir si decidís continuar.",
      },
      {
        q: "¿Cuánto dura una sesión?",
        a: "Las sesiones duran 40 minutos. Para coordinar la primera entrevista, indicá tu modalidad y franja horaria preferida. La disponibilidad se confirma por WhatsApp; el formulario no reserva un turno automáticamente.",
      },
      {
        q: "¿Cuánto tiempo dura el proceso y con qué frecuencia nos vemos?",
        a: "No puedo darte un número de sesiones antes de conocerte. Primero tenemos que conversar sobre tu consulta y sobre cómo podríamos trabajar. Acordamos la frecuencia y podemos revisarla a medida que avancemos.",
      },
    ],
  },
  {
    label: "Online, Olivos y exterior",
    items: [
      {
        q: "¿Dónde atendés de manera presencial?",
        a: "El consultorio está en Olivos, Vicente López. La dirección exacta se comparte al confirmar la entrevista. También atiendo online.",
      },
      {
        q: "¿Qué necesito para una sesión online?",
        a: "Un lugar privado, conexión estable y un teléfono o computadora con cámara y micrófono. Acordamos el medio de conexión antes del encuentro. La primera entrevista también permite conversar sobre si esta modalidad es adecuada para tu consulta.",
      },
      {
        q: "¿Puedo consultar si vivo fuera de Argentina?",
        a: "Podés escribir para consultar por atención online en español. Indicá el país donde vivís y tus horarios posibles para revisar la diferencia horaria y la posibilidad de atención según la normativa local. Es necesario confirmar esas condiciones antes de coordinar.",
      },
      {
        q: "¿Cuánto cuesta y cómo se paga?",
        a: `El honorario es de ${argentinaFee} ARS por sesión para Argentina y USD 35 para exterior. La forma de pago se acuerda por WhatsApp antes de la primera entrevista, también cuando consultás desde otro país.`,
      },
      {
        q: "¿Atendés por obra social o prepaga?",
        a: "La atención es particular. Si el honorario es una dificultad para empezar, podés plantearlo al consultar.",
      },
    ],
  },
  {
    label: "Forma de trabajo y privacidad",
    items: [
      {
        q: "¿Cuál es tu orientación?",
        a: "Trabajo desde el psicoanálisis de orientación lacaniana. En las sesiones prestamos atención a lo que contás, a los conflictos que te preocupan y a las situaciones que se repiten en tu vida. Podés preguntar por esta forma de trabajar antes de decidir si querés continuar.",
      },
      {
        q: "¿Siempre usás meditación o respiración?",
        a: "Mi formación incluye mindfulness, meditación y respiración consciente. Son recursos que puedo incorporar si tienen sentido en el proceso. No son una actividad obligatoria de las sesiones.",
      },
      {
        q: "¿Cómo cuidás la confidencialidad?",
        a: "Lo que compartís en consulta está protegido por el secreto profesional. Para conocer cómo se tratan los datos de contacto y de navegación, podés consultar la política de privacidad del sitio. Al escribir por WhatsApp para coordinar, alcanza con que indiques modalidad y horarios preferidos.",
      },
      {
        q: "¿Este espacio atiende urgencias?",
        a: "La atención se realiza con entrevista acordada. Este espacio no funciona como guardia ni brinda respuesta inmediata ante emergencias. En caso de riesgo inmediato, acudí a una guardia o contactá emergencias.",
      },
    ],
  },
];
