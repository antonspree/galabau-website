"use server";

import { Resend } from "resend";

import { contactFormSchema } from "@/lib/contact-schema";
import { siteConfig } from "@/lib/config";

export type ContactActionResult = {
  success: boolean;
  message: string;
};

export async function submitContactForm(
  input: unknown,
): Promise<ContactActionResult> {
  const parsed = contactFormSchema.safeParse(input);
  if (!parsed.success) {
    const first = parsed.error.flatten().fieldErrors;
    const msg =
      Object.values(first).flat()[0] ?? "Bitte Eingaben prüfen.";
    return { success: false, message: msg };
  }

  const data = parsed.data;
  const plot =
    data.plotSizeM2?.trim() &&
    Number.isFinite(Number(data.plotSizeM2.replace(",", ".")))
      ? Number(data.plotSizeM2.replace(",", "."))
      : undefined;
  const body = [
    `Name: ${data.firstName} ${data.lastName}`,
    `E-Mail: ${data.email}`,
    `Telefon: ${data.phone}`,
    data.cityZip ? `Stadt/PLZ: ${data.cityZip}` : null,
    `Thema: ${data.topic}`,
    plot ? `Grundstück ca. m²: ${plot}` : null,
    "",
    data.message,
  ]
    .filter(Boolean)
    .join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL ?? siteConfig.email;

  if (!apiKey) {
    console.info("[contact] mock send (kein RESEND_API_KEY):", body);
    return {
      success: true,
      message: "Vielen Dank! Wir melden uns innerhalb von 24 Stunden.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "GrünWerk Website <onboarding@resend.dev>",
      to: [to],
      subject: `Kontaktanfrage: ${data.topic}`,
      replyTo: data.email,
      text: body,
    });
    if (error) {
      console.error(error);
      return {
        success: false,
        message: "Versand fehlgeschlagen. Bitte später erneut versuchen oder anrufen.",
      };
    }
    return {
      success: true,
      message: "Vielen Dank! Wir melden uns innerhalb von 24 Stunden.",
    };
  } catch (e) {
    console.error(e);
    return {
      success: false,
      message: "Technischer Fehler beim Versand. Bitte telefonisch melden.",
    };
  }
}
