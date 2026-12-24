"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "./language-provider";

export function LeadForm() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = encodeURIComponent(
      t(
        "Hello Ashutosh ji, I would like the free astrology starter notes.",
        "नमस्ते आशुतोष जी, मुझे free astrology starter notes चाहिए।",
      ) + `\nName: ${name}\nEmail: ${email}`,
    );
    window.open(`https://wa.me/919658476170?text=${message}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={submit} className="mt-6 grid gap-3 sm:grid-cols-[1fr_1.2fr_auto]">
      <label>
        <span className="sr-only">{t("Name", "नाम")}</span>
        <input
          name="name"
          required
          autoComplete="name"
          placeholder={t("Your name", "आपका नाम")}
          className="focus-ring h-12 w-full rounded-md border border-white/20 bg-black/50 px-4 text-sm text-bone placeholder:text-smoke"
        />
      </label>
      <label>
        <span className="sr-only">{t("Email", "ईमेल")}</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t("Email address", "आपका email address")}
          className="focus-ring h-12 w-full rounded-md border border-white/20 bg-black/50 px-4 text-sm text-bone placeholder:text-smoke"
        />
      </label>
      <button type="submit" className="button-primary">
        {t("Get free notes", "Free notes पाएँ")}
      </button>
      {sent && (
        <p role="status" className="flex items-center gap-2 text-sm text-emerald-300 sm:col-span-3">
          <CheckCircle2 className="h-4 w-4" />
          {t(
            "Send the prepared message in WhatsApp to complete your request.",
            "अपनी request पूरी करने के लिए WhatsApp में तैयार message भेजें।",
          )}
        </p>
      )}
    </form>
  );
}
