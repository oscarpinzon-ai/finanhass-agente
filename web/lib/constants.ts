export const SITE = {
  name: "ColRed Seguros",
  claim: "Compra tu SOAT en menos de 2 minutos",
};

export const TRUST_INDICATORS = [
  { label: "Compra Segura" },
  { label: "Pago Protegido" },
  { label: "Registro Oficial" },
  { label: "Entrega inmediata" },
];

export const WHY_CHOOSE_US = [
  {
    title: "Compra en 2 minutos",
    description: "Cotiza, paga y listo. Sin filas, sin papeleo, sin complicaciones.",
    icon: "Timer",
  },
  {
    title: "Recíbelo por correo",
    description: "Tu SOAT digital llega directo a tu bandeja de entrada, listo para imprimir.",
    icon: "Mail",
  },
  {
    title: "Registro inmediato",
    description: "Tu póliza queda registrada al instante ante las entidades correspondientes.",
    icon: "FileCheck2",
  },
  {
    title: "Pago seguro",
    description: "Tarjetas, PSE y billeteras digitales con encriptación de nivel bancario.",
    icon: "ShieldCheck",
  },
  {
    title: "Recordatorio de vencimiento",
    description: "Te avisamos antes de que tu SOAT venza para que nunca manejes sin cobertura.",
    icon: "BellRing",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Ingresa tu placa",
    description: "Escribe la placa y el número de documento del propietario.",
    icon: "KeySquare",
  },
  {
    step: 2,
    title: "Confirma tus datos",
    description: "Verifica la información de tu vehículo y tu cotización al instante.",
    icon: "ClipboardCheck",
  },
  {
    step: 3,
    title: "Paga",
    description: "Elige tu método de pago preferido, 100% seguro y encriptado.",
    icon: "CreditCard",
  },
  {
    step: 4,
    title: "Recibe tu SOAT",
    description: "Tu póliza digital llega a tu correo, lista para usar de inmediato.",
    icon: "MailCheck",
  },
] as const;

export const COVERAGE = [
  {
    title: "Gastos médicos",
    summary: "Atención hospitalaria y tratamiento por lesiones en accidentes de tránsito.",
    detail: "Cubre hasta 800 SMLDV por persona en gastos de atención médica, quirúrgica y de rehabilitación.",
    icon: "Stethoscope",
  },
  {
    title: "Incapacidad permanente",
    summary: "Respaldo económico ante una discapacidad derivada de un accidente vial.",
    detail: "Indemnización de hasta 180 SMLDV según el grado de incapacidad certificado.",
    icon: "Accessibility",
  },
  {
    title: "Muerte y gastos funerarios",
    summary: "Apoyo a la familia en el peor de los escenarios.",
    detail: "Indemnización de 750 SMLDV por muerte y hasta 150 SMLDV en gastos funerarios.",
    icon: "HeartHandshake",
  },
  {
    title: "Gastos de transporte",
    summary: "Traslado de las víctimas al centro asistencial más cercano.",
    detail: "Cobertura de hasta 10 SMLDV por persona transportada tras el siniestro.",
    icon: "Ambulance",
  },
] as const;

export const FAQ = [
  {
    question: "¿Qué es el SOAT y por qué es obligatorio?",
    answer:
      "El SOAT (Seguro Obligatorio de Accidentes de Tránsito) protege a las víctimas de accidentes viales cubriendo gastos médicos, incapacidad y muerte. Es exigido por ley para todo vehículo que circule en Colombia.",
  },
  {
    question: "¿Cuánto tiempo tarda en llegar mi SOAT?",
    answer:
      "Tu póliza digital llega a tu correo electrónico de forma inmediata después de confirmar el pago, lista para descargar o imprimir.",
  },
  {
    question: "¿Con qué medios puedo pagar?",
    answer:
      "Aceptamos tarjetas de crédito y débito Visa y Mastercard, PSE y billeteras digitales, todo con encriptación de nivel bancario.",
  },
  {
    question: "¿Qué pasa si mi placa no aparece en el sistema?",
    answer:
      "Si no encontramos tu vehículo automáticamente, te pediremos algunos datos adicionales para completar la cotización sin perder tiempo.",
  },
  {
    question: "¿El precio del SOAT varía entre aseguradoras?",
    answer:
      "No. La tarifa del SOAT es regulada por la Superintendencia Financiera de Colombia y es igual en todas las aseguradoras autorizadas para la misma categoría de vehículo.",
  },
] as const;
