import { z } from "zod";

export const contactTopics = [
  "Gartenplanung & Design",
  "Pflasterarbeiten",
  "Terrassenbau",
  "Gartengestaltung",
  "Gartenpflege",
  "Rollrasen",
  "Zäune & Sichtschutz",
  "Bewässerungsanlage",
  "Teich",
  "Sonstiges",
] as const;

export const contactFormSchema = z
  .object({
    firstName: z.string().min(1, "Vorname erforderlich"),
    lastName: z.string().min(1, "Nachname erforderlich"),
    email: z.string().email("Gültige E-Mail eingeben"),
    phone: z.string().min(5, "Telefonnummer erforderlich"),
    cityZip: z.string().optional(),
    topic: z.enum(contactTopics),
    plotSizeM2: z.string().optional(),
    message: z.string().min(10, "Mindestens 10 Zeichen"),
    privacyAccepted: z.boolean(),
  })
  .refine((d) => d.privacyAccepted === true, {
    path: ["privacyAccepted"],
    message: "Bitte der Datenschutzerklärung zustimmen.",
  });

export type ContactFormValues = z.infer<typeof contactFormSchema>;
