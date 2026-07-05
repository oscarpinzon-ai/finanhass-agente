export interface QuoteResultData {
  plate: string;
  category: string;
  price: number;
  validUntil: string;
}

const CATEGORIES = ["Automóvil particular", "Motocicleta", "Camioneta", "Campero"];

/**
 * Genera una cotización simulada de forma determinística a partir de la placa.
 * No hay integración real con el motor de tarifas de la SFC ni con pasarelas de pago;
 * esto es una demo de la experiencia de usuario.
 */
export async function getMockQuote(plate: string): Promise<QuoteResultData> {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const hash = Array.from(plate).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const category = CATEGORIES[hash % CATEGORIES.length];
  const price = 420000 + (hash % 6) * 55000;

  const validUntil = new Date();
  validUntil.setFullYear(validUntil.getFullYear() + 1);

  return {
    plate,
    category,
    price,
    validUntil: validUntil.toLocaleDateString("es-CO", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }),
  };
}
