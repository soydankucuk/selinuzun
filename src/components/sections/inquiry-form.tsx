"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function InquiryForm() {
  const [pending, setPending] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);

    window.setTimeout(() => {
      setPending(false);
      form.reset();
      toast.success("Mesajınız alındı. En kısa sürede dönüş yapacağım.");
    }, 400);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-name">Ad Soyad</Label>
        <Input
          id="inquiry-name"
          name="name"
          required
          autoComplete="name"
          placeholder="Adınız"
          className="h-11 rounded-xl bg-card px-3.5"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-email">E-posta</Label>
        <Input
          id="inquiry-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="ornek@posta.com"
          className="h-11 rounded-xl bg-card px-3.5"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-message">Mesaj</Label>
        <Textarea
          id="inquiry-message"
          name="message"
          required
          rows={5}
          placeholder="Kısaca nasıl yardımcı olabilirim?"
          className="min-h-32 rounded-xl bg-card px-3.5 py-3"
        />
      </div>
      <Button type="submit" size="xl" variant="accent" disabled={pending} className="mt-1 w-full sm:w-auto">
        {pending ? "Gönderiliyor…" : "Gönder"}
      </Button>
    </form>
  );
}
