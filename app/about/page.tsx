import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Astrale (Astraleinfo) is a web and IT studio in Chennai building websites, web apps and business software.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <PageShell eyebrow="About Astrale" title="Work directly with the people who build your product.">
      <p>
        Astrale (astraleinfo.com) is a web and IT studio based in {site.city}, {site.region}, India. We design, build
        and support websites, web applications, clinic management software, custom business software and automation
        for businesses of every size.
      </p>
      <h2 style={{ color: "var(--fg)", fontSize: 24, margin: "36px 0 10px" }}>How we work</h2>
      <ul style={{ paddingLeft: 20 }}>
        <li>Design and development under one roof, so there are fewer handoffs.</li>
        <li>You review the design before we build it.</li>
        <li>Regular progress updates and clear milestones.</li>
        <li>Deployment and ongoing support after launch.</li>
      </ul>
      <h2 style={{ color: "var(--fg)", fontSize: 24, margin: "36px 0 10px" }}>Get in touch</h2>
      <p>
        Email <a href={`mailto:${site.email}`} style={{ color: "var(--fg)" }}>{site.email}</a> or visit our{" "}
        <a href="/contact" style={{ color: "var(--fg)" }}>contact page</a>.
      </p>
    </PageShell>
  );
}
