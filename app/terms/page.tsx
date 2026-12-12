import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Astrale website and services.",
  alternates: { canonical: "/terms" },
};

const h = { color: "var(--fg)", fontSize: 22, margin: "32px 0 8px" } as const;

export default function Terms() {
  return (
    <PageShell eyebrow="Legal" title="Terms & Conditions">
      <p>Last updated: December 2026. By using astraleinfo.com you agree to these terms.</p>
      <h2 style={h}>Use of the website</h2>
      <p>You agree to use the site lawfully and not to disrupt it, attempt unauthorised access, or submit false or harmful content.</p>
      <h2 style={h}>Services</h2>
      <p>Descriptions on this site are informational. Project scope, timelines, pricing and deliverables are agreed in a written proposal or contract before work begins.</p>
      <h2 style={h}>Intellectual property</h2>
      <p>Site content, branding and design belong to Astrale unless stated otherwise. Ownership of delivered work is set out in each project agreement.</p>
      <h2 style={h}>Liability</h2>
      <p>The site is provided “as is”. To the extent permitted by law, Astrale is not liable for indirect or consequential loss arising from use of the site.</p>
      <h2 style={h}>Governing law</h2>
      <p>These terms are governed by the laws of India, with jurisdiction in the courts of {site.city}, {site.region}.</p>
      <h2 style={h}>Contact</h2>
      <p>Email <a href={`mailto:${site.email}`} style={{ color: "var(--fg)" }}>{site.email}</a>. See also our <a href="/privacy" style={{ color: "var(--fg)" }}>Privacy Policy</a>.</p>
    </PageShell>
  );
}
