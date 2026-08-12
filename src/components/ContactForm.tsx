"use client";

import type { FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { getSiteContent } from "@/lib/site-content";

export function ContactForm({ locale, email }: { locale: Locale; email: string }) {
  const content = getSiteContent(locale).contactForm;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = locale === "zh" ? "序游网站咨询" : "SUYU Website Enquiry";
    const body = [
      `${content.name}: ${form.get("name")}`,
      `${content.country}: ${form.get("country")}`,
      `${content.travelDate}: ${form.get("travelDate") || "-"}`,
      `${content.travelers}: ${form.get("travelers")}`,
      `${content.service}: ${form.get("service")}`,
      "",
      `${content.message}:`,
      String(form.get("message") || "-"),
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const fieldClass = "mt-2 min-h-12 w-full border border-jade/20 bg-bone px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink-soft/40 focus:border-jade";

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-medium text-ink">{content.name}<span className="sr-only"> ({content.required})</span><input className={fieldClass} name="name" autoComplete="name" required /></label>
      <label className="text-sm font-medium text-ink">{content.country}<span className="sr-only"> ({content.required})</span><input className={fieldClass} name="country" autoComplete="country-name" required /></label>
      <label className="text-sm font-medium text-ink">{content.travelDate}<input className={fieldClass} name="travelDate" type="date" /></label>
      <label className="text-sm font-medium text-ink">{content.travelers}<span className="sr-only"> ({content.required})</span><input className={fieldClass} name="travelers" type="number" min="1" defaultValue="1" required /></label>
      <label className="text-sm font-medium text-ink sm:col-span-2">{content.service}<span className="sr-only"> ({content.required})</span>
        <select className={fieldClass} name="service" required defaultValue="">
          <option value="" disabled>{locale === "zh" ? "请选择" : "Select a service"}</option>
          {content.services.map((service) => <option key={service}>{service}</option>)}
        </select>
      </label>
      <label className="text-sm font-medium text-ink sm:col-span-2">{content.message}<textarea className={`${fieldClass} min-h-36 resize-y`} name="message" rows={5} /></label>
      <div className="sm:col-span-2">
        <button type="submit" className="inline-flex min-h-12 items-center bg-jade-deep px-7 py-3.5 text-sm font-semibold text-bone transition-colors hover:bg-jade">{content.submit}<span className="ml-3" aria-hidden>→</span></button>
      </div>
    </form>
  );
}
