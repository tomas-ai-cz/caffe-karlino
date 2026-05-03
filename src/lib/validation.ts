import { z } from "zod";

const phoneRegex = /^\+?[0-9 ()/-]{9,20}$/;

export const reservationSchema = z.object({
  name: z
    .string()
    .min(2, "Zadejte své jméno")
    .max(80, "Jméno je příliš dlouhé"),
  email: z.email({ message: "Neplatný e-mail" }).max(120),
  phone: z
    .string()
    .regex(phoneRegex, "Neplatné telefonní číslo")
    .min(9, "Telefon je krátký"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Neplatné datum"),
  time: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Neplatný čas"),
  guests: z
    .number({ message: "Vyberte počet osob" })
    .int()
    .min(1, "Minimálně 1 osoba")
    .max(8, "Pro skupiny nad 8 osob nás kontaktujte"),
  notes: z.string().max(500, "Maximálně 500 znaků").optional().or(z.literal("")),
  hp: z.string().max(0, "spam").optional(), // honeypot
});

export type ReservationInput = z.infer<typeof reservationSchema>;
