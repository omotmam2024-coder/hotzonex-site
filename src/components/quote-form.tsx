"use client";

import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";

import { requestQuote, type QuoteState } from "@/app/actions/quote";
import { Button } from "@/components/ui/button";
import { siteConfig, whatsappHref } from "@/config/site";
import { cn } from "@/lib/utils";

const initialState: QuoteState = { status: "idle" };

const fieldClass =
  "mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-base text-foreground shadow-xs outline-none placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20 aria-invalid:border-error";

/**
 * The quote request form. Each request is emailed to Hotzonex by the requestQuote
 * server action. It works without JavaScript, and if sending fails it offers the
 * same request on WhatsApp.
 */
export function QuoteForm({ service, className }: { service?: string; className?: string }) {
  const [state, formAction, pending] = useActionState(requestQuote, initialState);
  const startedRef = useRef<HTMLInputElement>(null);

  // Set in the browser, not at render: pages are prerendered, so a render-time stamp would be stale.
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, []);

  if (state.status === "sent") {
    return (
      <div className={cn("rounded-2xl border border-success/30 bg-success/5 p-8 text-center", className)} role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-success" aria-hidden />
        <h3 className="mt-4 text-2xl font-extrabold">Thank you. Your request has been sent.</h3>
        <p className="mx-auto mt-3 max-w-md text-base leading-7">
          A member of the Hotzonex team will call or message you during office hours ({siteConfig.contact.hours.toLowerCase()}) to
          discuss your needs.
        </p>
        <Button variant="outline" asChild className="mt-6">
          <a href={state.fallbackHref ?? whatsappHref()} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" aria-hidden />
            Need it urgently? WhatsApp us
          </a>
        </Button>
      </div>
    );
  }

  const values = state.values ?? {};
  const errorFor = (field: keyof NonNullable<QuoteState["errors"]>) =>
    state.errors?.[field] ? (
      <p id={`${field}-error`} className="mt-1 text-sm font-medium text-error">
        {state.errors[field]}
      </p>
    ) : null;
  const invalid = (field: keyof NonNullable<QuoteState["errors"]>) =>
    state.errors?.[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  return (
    <form action={formAction} className={cn("rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8", className)} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="text-sm font-semibold text-foreground">
            Your name <span className="text-error">*</span>
          </label>
          <input id="quote-name" name="name" required autoComplete="name" defaultValue={values.name} className={fieldClass} {...invalid("name")} />
          {errorFor("name")}
        </div>
        <div>
          <label htmlFor="quote-phone" className="text-sm font-semibold text-foreground">
            Phone or WhatsApp <span className="text-error">*</span>
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+211 …"
            defaultValue={values.phone}
            className={fieldClass}
            {...invalid("phone")}
          />
          {errorFor("phone")}
        </div>
        <div>
          <label htmlFor="quote-organization" className="text-sm font-semibold text-foreground">
            Organization <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input id="quote-organization" name="organization" autoComplete="organization" defaultValue={values.organization} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="quote-email" className="text-sm font-semibold text-foreground">
            Email <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input id="quote-email" name="email" type="email" autoComplete="email" defaultValue={values.email} className={fieldClass} {...invalid("email")} />
          {errorFor("email")}
        </div>
        <div>
          <label htmlFor="quote-service" className="text-sm font-semibold text-foreground">
            Service needed <span className="text-error">*</span>
          </label>
          <select
            id="quote-service"
            name="service"
            required
            defaultValue={values.service ?? service ?? ""}
            className={fieldClass}
            {...invalid("service")}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {siteConfig.services.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
            <option value="other">Other / not sure</option>
          </select>
          {errorFor("service")}
        </div>
        <div>
          <label htmlFor="quote-region" className="text-sm font-semibold text-foreground">
            Where is the work? <span className="text-error">*</span>
          </label>
          <select id="quote-region" name="region" required defaultValue={values.region ?? "Juba"} className={fieldClass} {...invalid("region")}>
            {siteConfig.regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
          {errorFor("region")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-message" className="text-sm font-semibold text-foreground">
            Tell us about your project <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="quote-message"
            name="message"
            rows={4}
            placeholder="For example: office of 25 staff, two buildings, need Starlink and Wi-Fi in every room."
            defaultValue={values.message}
            className={fieldClass}
          />
        </div>
      </div>

      {/* Bot traps: real visitors never see or fill these. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="quote-website">Leave this empty</label>
        <input id="quote-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedRef} type="hidden" name="started" />

      {state.status === "error" && state.message && (
        <div className="mt-6 rounded-xl border border-error/30 bg-error/5 p-4" role="alert">
          <p className="text-sm font-medium text-error">{state.message}</p>
          {state.fallbackHref && (
            <Button asChild className="mt-3 bg-[#25D366] text-deep hover:bg-[#1fb65d]">
              <a href={state.fallbackHref} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" aria-hidden />
                Send on WhatsApp
              </a>
            </Button>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
          {pending ? "Sending…" : "Request a free quote"}
        </Button>
        <p className="text-xs leading-5 text-muted-foreground sm:max-w-xs">
          We use your details only to reply to this request. See our{" "}
          <a href="/privacy" className="underline underline-offset-2">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
