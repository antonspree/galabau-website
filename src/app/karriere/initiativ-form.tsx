"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function InitiativForm() {
  const [pending, startTransition] = useTransition();
  const [fileName, setFileName] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    startTransition(async () => {
      await new Promise((r) => setTimeout(r, 400));
      toast.success(
        "Vielen Dank! Ihre Initiativbewerbung wurde als Demo übermittelt. Dateiupload erfolgt nach Anbindung eines Speichers (z. B. S3).",
      );
      (e.target as HTMLFormElement).reset();
      setFileName(null);
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="init-name">Name</Label>
          <Input id="init-name" name="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="init-email">E-Mail</Label>
          <Input id="init-email" name="email" type="email" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="init-position">Gewünschte Position</Label>
        <Input id="init-position" name="position" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="init-msg">Nachricht</Label>
        <Textarea id="init-msg" name="message" rows={4} required minLength={10} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="init-cv">Lebenslauf (PDF)</Label>
        <Input
          id="init-cv"
          name="cv"
          type="file"
          accept=".pdf,application/pdf"
          onChange={(ev) => {
            const f = ev.target.files?.[0];
            setFileName(f?.name ?? null);
          }}
        />
        {fileName ? (
          <p className="text-xs text-muted-foreground">Ausgewählt: {fileName}</p>
        ) : null}
      </div>
      <Button
        type="submit"
        disabled={pending}
        className="bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {pending ? "Senden…" : "Initiativbewerbung absenden"}
      </Button>
    </form>
  );
}
