"use server";

import { track } from "@vercel/analytics/server";

import { getService, siteConfig, whatsappHref } from "@/config/site";

export type QuoteState = {
  status: "idle" | "sent" | "error";
  message?: string;
  /** Field name → problem, shown under the field. */
  errors?: Partial<Record<"name" | "phone" | "email" | "service" | "region" | "message", string>>;
  /** On failure: a WhatsApp link carrying the request, so the lead is never lost. */
  fallbackHref?: string;
  /** The submitted values, so the form keeps them after a failed attempt. */
  values?: Record<string, string>;
};

const LIMITS = { name: 120, phone: 40, organization: 160, email: 160, message: 3000 };

/** Submissions faster than this after the form appeared are treated as bots. */
const MIN_FILL_MS = 2500;

function text(formData: FormData, key: string, max = 200) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);

export async function requestQuote(_previous: QuoteState, formData: FormData): Promise<QuoteState> {
  const values = {
    name: text(formData, "name", LIMITS.name),
    phone: text(formData, "phone", LIMITS.phone),
    organization: text(formData, "organization", LIMITS.organization),
    email: text(formData, "email", LIMITS.email),
    service: text(formData, "service"),
    region: text(formData, "region"),
    message: text(formData, "message", LIMITS.message),
  };

  // Honeypot and timing checks: pretend success so bots learn nothing.
  const startedAt = Number(text(formData, "started"));
  if (text(formData, "website") || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return { status: "sent" };
  }

  const errors: QuoteState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (values.phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a phone or WhatsApp number we can call.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please check the email address.";
  const service = values.service === "other" ? undefined : getService(values.service);
  if (!service && values.service !== "other") errors.service = "Please choose a service.";
  if (!siteConfig.regions.includes(values.region)) errors.region = "Please choose where the work is.";
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  const serviceTitle = service?.title ?? "Other / not sure";
  const rows: [string, string][] = [
    ["Name", values.name],
    ["Phone / WhatsApp", values.phone],
    ["Organization", values.organization || "—"],
    ["Email", values.email || "—"],
    ["Service", serviceTitle],
    ["Location", values.region],
    ["Message", values.message || "—"],
  ];

  const fallbackHref = whatsappHref(
    `${serviceTitle} in ${values.region}. My name is ${values.name}${values.organization ? ` (${values.organization})` : ""}, phone ${values.phone}${values.message ? `. ${values.message.replace(/[.\s]+$/, "")}` : ""}`,
  );

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Quote request not emailed: RESEND_API_KEY is not set.");
    return {
      status: "error",
      message: "We could not send your request from the website just now. Please send it to us on WhatsApp instead. Your details are already filled in.",
      fallbackHref,
      values,
    };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM_EMAIL || "Hotzonex website <onboarding@resend.dev>",
      to: [process.env.QUOTE_TO_EMAIL || siteConfig.contact.email],
      reply_to: values.email || undefined,
      subject: `Quote request: ${serviceTitle} (${values.region}) from ${values.organization || values.name}`,
      text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: `<h2>New quote request from hotzonex.dev</h2><table cellpadding="6">${rows
        .map(([label, value]) => `<tr><th align="left" valign="top">${label}</th><td>${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`)
        .join("")}</table>`,
    }),
  }).catch((error: unknown) => {
    console.error("Quote request email failed:", error);
    return null;
  });

  if (!response?.ok) {
    if (response) console.error("Quote request email failed:", response.status, await response.text());
    return {
      status: "error",
      message: "Something went wrong sending your request. Please send it to us on WhatsApp instead. Your details are already filled in.",
      fallbackHref,
      values,
    };
  }

  await track("quote_submitted", { service: service?.slug ?? "other", region: values.region }).catch(() => {});

  return { status: "sent", fallbackHref };
}
