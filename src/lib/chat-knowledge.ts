type Action = "diagnostic" | "whatsapp" | "email";

export type ChatReply = {
  text: string;
  actions: readonly Action[];
};

const diagnostic = ["diagnostic"] as const;
const contact = ["whatsapp", "email", "diagnostic"] as const;

const replies = {
  contact: {
    text: "Puedes comunicarte con nuestro equipo por WhatsApp al +52 811 060 1127 o por correo a hello@monstercloudhub.com. También puedes solicitar un diagnóstico técnico.",
    actions: contact,
  },
  pricing: {
    text: "El costo depende de los módulos, la cantidad de usuarios y las integraciones que necesites. Podemos revisar tu alcance en una llamada de diagnóstico técnico gratuita para preparar una cotización.",
    actions: diagnostic,
  },
  nda: {
    text: "Podemos firmar un acuerdo de confidencialidad (NDA) antes de que compartas tus procesos o el alcance detallado. El código desarrollado es 100% propiedad de tu empresa.",
    actions: diagnostic,
  },
  ownership: {
    text: "El código fuente y la base de datos desarrollados son 100% propiedad de tu empresa. En un ERP propio no pagas licencias mensuales por usuario.",
    actions: diagnostic,
  },
  experience: {
    text: "Monster Cloud Hub cuenta con más de 10 años en la industria, más de 1,600 proyectos completados y un 97% de satisfacción. También ofrecemos soporte después de la entrega.",
    actions: diagnostic,
  },
  timeline: {
    text: "Como referencia, un MVP suele tomar entre 4 y 8 semanas y un ERP integral puede tomar de 3 a 6 meses. La estimación depende del alcance y podrás validar avances funcionales en cada sprint.",
    actions: diagnostic,
  },
  erp: {
    text: "Un ERP propio centraliza compras, inventarios y finanzas siguiendo los flujos de tu empresa. El código es 100% tuyo y no pagas licencias mensuales por usuario.",
    actions: diagnostic,
  },
  crm: {
    text: "Creamos CRMs propietarios para gestionar prospectos, automatizar el seguimiento de ventas e integrar el proceso comercial al flujo de tu empresa.",
    actions: diagnostic,
  },
  mobile: {
    text: "Desarrollamos apps para iOS y Android con React Native o Flutter. También hacemos desarrollo nativo cuando el proyecto requiere alto rendimiento o integraciones profundas con el dispositivo.",
    actions: diagnostic,
  },
  software: {
    text: "Construimos portales B2B, APIs de alta concurrencia y plataformas cloud o SaaS a medida de los procesos de tu empresa.",
    actions: diagnostic,
  },
  support: {
    text: "Ofrecemos soporte preventivo y correctivo, monitoreo, optimización de bases de datos y modernización de software legacy bajo acuerdos de nivel de servicio (SLAs).",
    actions: diagnostic,
  },
  services: {
    text: "Monster Cloud Hub es una fábrica de software empresarial y soluciones cloud. Desarrollamos ERP y CRM propios, apps móviles, portales B2B y plataformas a medida. También damos mantenimiento y modernizamos sistemas existentes.",
    actions: diagnostic,
  },
  diagnosis: {
    text: "En el diagnóstico técnico gratuito revisamos el reto, los módulos y las integraciones para estimar el alcance de tu proyecto.",
    actions: diagnostic,
  },
} satisfies Record<string, ChatReply>;

const intents: ReadonlyArray<readonly [RegExp, keyof typeof replies]> = [
  [/\b(whatsapp|correo|email|hablar|contacto|telefono|asesor)\b/, "contact"],
  [/\b(cuanto (cuesta|costaria|vale)|precio|precios|costo|costos|cotizacion|cotizar|presupuesto|tarifa)\b/, "pricing"],
  [/\b(nda|confidencialidad|seguridad|acuerdo de confidencialidad)\b/, "nda"],
  [/\b(propiedad|codigo fuente|a quien pertenece|dueno del codigo)\b/, "ownership"],
  [/\b(experiencia|trayectoria|satisfaccion|proyectos completados|respaldo)\b/, "experience"],
  [/\b(cuanto (tiempo|tarda|tardan|tardaria|dura|duraria)|plazo|plazos|semanas|tiempos|sprints)\b/, "timeline"],
  [/\b(diagnostico|agendar|cita)\b/, "diagnosis"],
  [/\b(mantenimiento|soporte|modernizacion|legacy|sla|slas|refactorizacion)\b/, "support"],
  [/\b(erp|erps|inventario|inventarios|compras)\b/, "erp"],
  [/\b(crm|crms|prospectos|embudo|ventas)\b/, "crm"],
  [/\b(app|apps|movil|moviles|ios|android|flutter|react native)\b/, "mobile"],
  [/\b(saas|portales|api|apis|cloud|software a (la )?medida)\b/, "software"],
  [/\b(servicios|soluciones|que hacen|que ofrecen|quienes son|quien eres)\b/, "services"],
];

export const welcomeReply: ChatReply = {
  text: "Hola, soy el asistente de primer contacto de Monster Cloud Hub. ¿Qué te gustaría saber sobre nuestras soluciones de software empresarial?",
  actions: [],
};

export const quickPrompts = [
  "¿Por qué crear un ERP propio?",
  "¿Desarrollan apps móviles?",
  "¿Cuánto cuesta un desarrollo a medida?",
  "Hablar por WhatsApp con un ingeniero",
] as const;

export function answerQuestion(question: string): ChatReply {
  const normalized = question
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

  const intent = intents.find(([pattern]) => pattern.test(normalized));
  if (intent) return replies[intent[1]];

  return {
    text: "Puedo ayudarte con preguntas sobre ERP, CRM, apps móviles, software a medida y mantenimiento. Para una consulta específica, puedes solicitar un diagnóstico o escribirnos por WhatsApp.",
    actions: ["diagnostic", "whatsapp"],
  };
}
