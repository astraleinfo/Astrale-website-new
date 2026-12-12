import type { ReactNode } from "react";
import BrandLogo from "./BrandLogo";
import { site } from "@/lib/site";

export const legalLinks = [
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms & Conditions"],
] as const;

// Shared frame for the standalone pages (About, Contact, Privacy, Terms).
export default function PageShell({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <>
      <div className="wrap" style={{ paddingTop: 24 }}>
        <a className="logo" href="/" aria-label="Astrale home"><BrandLogo height={48} priority /></a>
      </div>
      <main>
        <div className="wrap" style={{ maxWidth: 820, paddingBlock: "64px 80px" }}>
          <p className="eyebrow mono">{eyebrow}</p>
          <h1 className="h2">{title}</h1>
          <div className="page-body" style={{ marginTop: 32, color: "var(--muted)", fontSize: 17, lineHeight: 1.7 }}>
            {children}
          </div>
        </div>
      </main>
      <footer className="foot">
        <div className="wrap">
          <div className="fbot" style={{ marginTop: 0 }}>
            <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
            <nav aria-label="Legal" style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              {legalLinks.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
              <a href="/">Home</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
