import { z } from "zod";

const PLATE_REGEX = /^[A-Z]{3}[0-9]{2}[A-Z0-9]$/;
const DOCUMENT_REGEX = /^\d{6,10}$/;

export const quoteSchema = z.object({
  plate: z
    .string()
    .min(1, "Ingresa la placa de tu vehículo")
    .transform((value) => value.trim().toUpperCase().replace(/\s|-/g, ""))
    .pipe(
      z
        .string()
        .regex(PLATE_REGEX, "Formato inválido. Ej: ABC123 o ABC12D")
    ),
  document: z
    .string()
    .min(1, "Ingresa tu número de documento")
    .transform((value) => value.trim().replace(/\D/g, ""))
    .pipe(
      z
        .string()
        .regex(DOCUMENT_REGEX, "Debe tener entre 6 y 10 dígitos")
    ),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
export type QuoteFormInput = z.input<typeof quoteSchema>;
