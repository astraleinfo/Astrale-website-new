import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Astrale for websites, web apps, clinic software and custom business software.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <PageShell eyebrow="Contact" title="Let’s find the right solution for your business.">
      <address style={{ fontStyle: "normal", marginBottom: 32, display: "grid", gap: 6 }}>
        <span>Email: <a href={`mailto:${site.email}`} style={{ color: "var(--fg)" }}>{site.email}</a></span>
        <span>Phone: <a href={`tel:${site.phone}`} style={{ color: "var(--fg)" }}>{site.phoneDisplay}</a></span>
        <span>Office: {site.city}, {site.region}, India</span>
        <span>Hours: {site.hours}</span>
      </address>
      <ContactForm />
    </PageShell>
  );
}
