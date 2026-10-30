"use client";

import { useState, type FormEvent } from "react";
import { Send } from "./icons";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";

const services = [
  "Clinic Management Software Demo",
  "Website or Web Application",
  "Custom Business Software",
  "Automation & Integrations",
  "Other",
];

type Status = { kind: "ok" | "err"; msg: string } | null;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const name = data.name?.trim(), email = data.email?.trim(), message = data.brief?.trim();

    if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus({ kind: "err", msg: "Please fill in your name, a valid email and a little about your requirements." });
      const bad = [...form.querySelectorAll<HTMLInputElement>("[required]")].find(
        (f) => !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value)),
      );
      bad?.focus();
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      // Apps Script web apps don't send CORS headers, so the response is opaque;
      // a resolved fetch means the request reached Google.
      await fetch(site.sheetUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: data.phone?.trim() ?? "",
          company: data.company?.trim() ?? "",
          service: data.service,
          message,
        }),
      });
      track("generate_lead", { form: "contact", service: data.service });
      setStatus({ kind: "ok", msg: "Thanks! Your message has been sent. We’ll be in touch soon." });
      form.reset();
    } catch {
      track("form_error", { form: "contact" });
      setStatus({
        kind: "err",
        msg: `Something went wrong sending your message. Please email ${site.email} or call ${site.phoneDisplay}.`,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="glass rv" onSubmit={onSubmit} noValidate aria-label="Enquiry">
      <div className="two">
        <div>
          <label htmlFor="f-name">Full name *</label>
          <input id="f-name" name="name" required autoComplete="name" placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="f-email">Work email *</label>
          <input id="f-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        </div>
      </div>
      <div className="two">
        <div>
          <label htmlFor="f-phone">Phone number</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91" />
        </div>
        <div>
          <label htmlFor="f-co">Business / Clinic name</label>
          <input id="f-co" name="company" autoComplete="organization" placeholder="Your business name" />
        </div>
      </div>
      <div>
        <label htmlFor="f-svc">What are you looking for?</label>
        <select id="f-svc" name="service" defaultValue={services[0]}>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-brief">Tell us about your requirements *</label>
        <textarea id="f-brief" name="brief" required placeholder="What problem are you trying to solve?" />
      </div>
      <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
        <span className="formnote">We’ll use your details only to respond to your enquiry.</span>
        <button className="btn btn-p mag" type="submit" disabled={sending} aria-busy={sending}>
          {sending ? "Sending…" : "Let’s Talk"} <Send />
        </button>
      </div>
      <p
        className="sent"
        role="status"
        aria-live="polite"
        hidden={!status}
        style={
          status?.kind === "err"
            ? { color: "#FFB86B", borderColor: "rgba(255,184,107,.45)", background: "rgba(255,184,107,.08)" }
            : undefined
        }
      >
        {status?.msg}
      </p>
    </form>
  );
}
