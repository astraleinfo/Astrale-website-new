import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Astrale collects, uses and protects personal information.",
  alternates: { canonical: "/privacy" },
};

const h = { color: "var(--fg)", fontSize: 22, margin: "32px 0 8px" } as const;

export default function Privacy() {
  return (
    <PageShell eyebrow="Legal" title="Privacy Policy">
      <p>Last updated: December 2026. This policy explains how Astrale (“we”, “us”) handles information on astraleinfo.com.</p>
      <h2 style={h}>Information we collect</h2>
      <p>
        When you use our contact form we collect your name, email address, optional phone number and the message you
        send. We also collect basic, anonymous usage data (pages viewed, device and browser type) through analytics,
        and, if you opt in to notifications, a push-notification identifier.
      </p>
      <h2 style={h}>How we use it</h2>
      <p>To reply to your enquiry, provide and improve our services, send notifications you have agreed to, and keep the site secure.</p>
      <h2 style={h}>Sharing</h2>
      <p>
        We do not sell your personal information. We share it only with service providers that help us run the site
        (such as hosting, analytics and notification providers) and where required by law.
      </p>
      <h2 style={h}>Cookies and analytics</h2>
      <p>We use cookies and similar technologies for analytics and to remember your theme preference. You can block cookies in your browser settings.</p>
      <h2 style={h}>Retention and your rights</h2>
      <p>We keep enquiries only as long as needed to respond and for record-keeping. You may ask to access, correct or delete your information, or unsubscribe from notifications, at any time.</p>
      <h2 style={h}>Contact</h2>
      <p>Questions? Email <a href={`mailto:${site.email}`} style={{ color: "var(--fg)" }}>{site.email}</a>.</p>
    </PageShell>
  );
}
