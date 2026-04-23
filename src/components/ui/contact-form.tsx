"use client";

import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { submitContactForm } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  contactFormSchema,
  contactTopics,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type ContactFormProps = {
  className?: string;
  compact?: boolean;
};

const defaultValues: ContactFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  cityZip: "",
  topic: "Gartenplanung & Design",
  plotSizeM2: "",
  message: "",
  privacyAccepted: false,
};

export function ContactForm({ className, compact }: ContactFormProps) {
  const [pending, startTransition] = useTransition();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues,
  });

  const onSubmit = form.handleSubmit((values) => {
    startTransition(async () => {
      const res = await submitContactForm(values);
      if (res.success) {
        toast.success(res.message);
        form.reset(defaultValues);
      } else {
        toast.error(res.message);
      }
    });
  });

  return (
    <form onSubmit={onSubmit} className={cn("space-y-4", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">Vorname</Label>
          <Input id="firstName" {...form.register("firstName")} />
          {form.formState.errors.firstName ? (
            <p className="text-xs text-destructive">
              {form.formState.errors.firstName.message}
            </p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Nachname</Label>
          <Input id="lastName" {...form.register("lastName")} />
          {form.formState.errors.lastName ? (
            <p className="text-xs text-destructive">
              {form.formState.errors.lastName.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">E-Mail</Label>
        <Input id="email" type="email" {...form.register("email")} />
        {form.formState.errors.email ? (
          <p className="text-xs text-destructive">
            {form.formState.errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Telefon</Label>
        <Input id="phone" type="tel" {...form.register("phone")} />
        {form.formState.errors.phone ? (
          <p className="text-xs text-destructive">
            {form.formState.errors.phone.message}
          </p>
        ) : null}
      </div>

      {!compact ? (
        <div className="space-y-2">
          <Label htmlFor="cityZip">Stadt / PLZ</Label>
          <Input id="cityZip" {...form.register("cityZip")} />
        </div>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="topic">Worum geht es?</Label>
        <Controller
          control={form.control}
          name="topic"
          render={({ field }) => (
            <select
              id="topic"
              className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              {...field}
            >
              {contactTopics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          )}
        />
      </div>

      {!compact ? (
        <div className="space-y-2">
          <Label htmlFor="plotSizeM2">Grundstücksgröße (m², optional)</Label>
          <Input
            id="plotSizeM2"
            type="number"
            min={1}
            step={1}
            {...form.register("plotSizeM2")}
          />
        </div>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="message">Ihre Nachricht</Label>
        <Textarea id="message" rows={compact ? 4 : 6} {...form.register("message")} />
        {form.formState.errors.message ? (
          <p className="text-xs text-destructive">
            {form.formState.errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="flex items-start gap-2">
        <Controller
          control={form.control}
          name="privacyAccepted"
          render={({ field }) => (
            <input
              id="privacy"
              type="checkbox"
              className="mt-1 size-4 rounded border-input"
              checked={field.value}
              onChange={(e) => field.onChange(e.target.checked)}
              onBlur={field.onBlur}
              ref={field.ref}
            />
          )}
        />
        <Label htmlFor="privacy" className="text-sm font-normal leading-snug">
          Ich stimme der{" "}
          <a href="/datenschutz" className="text-primary underline">
            Datenschutzerklärung
          </a>{" "}
          zu.
        </Label>
      </div>
      {form.formState.errors.privacyAccepted ? (
        <p className="text-xs text-destructive">
          {form.formState.errors.privacyAccepted.message}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={pending}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {pending ? "Wird gesendet…" : "Jetzt kostenlos anfragen →"}
      </Button>
    </form>
  );
}
