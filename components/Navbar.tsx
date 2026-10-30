"use client";

import { useEffect, useState } from "react";
import { Arrow, Close, Menu, Moon, Sun } from "./icons";
import BrandLogo from "./BrandLogo";
import { isLightTheme } from "@/lib/theme";
import { track } from "@/lib/analytics";

const links = [
  ["#services", "Services"],
  ["#clinic", "Clinic Software"],
  ["#about", "About"],
  ["#process", "Our Process"],
  ["#contact", "Contact"],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => innerWidth > 900 && setOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    };
  }, [open]);

  function toggleTheme() {
    const next = isLightTheme() ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("astrale-theme", next);
    } catch {}
    track("theme_toggle", { theme: next });
  }

  return (
    <div className="wrap navwrap">
      <header className="nav">
        <div className="nav-in">
          <a className="logo" href="#top" aria-label="Astrale home">
            <BrandLogo height={48} priority />
          </a>
          <nav className="links" aria-label="Main">
            {links.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-r">
            <button className="theme-btn" type="button" aria-label="Switch theme" onClick={toggleTheme}>
              <Moon className="moon" />
              <Sun className="sun" />
            </button>
            <a
              className="btn btn-p mag nav-cta"
              href="#contact"
              data-track="nav_book_demo"
              style={{ padding: "11px 18px", fontSize: 14 }}
            >
              Book a Demo <Arrow />
            </a>
            <button
              className="menu-btn"
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((o) => !o)}
            >
              <Menu className="bars3" />
              <Close className="x" />
            </button>
          </div>
        </div>
        <nav className="mnav" id="mobile-nav" aria-label="Mobile" hidden={!open}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="btn btn-p"
            href="#contact"
            data-track="mobile_nav_book_demo"
            onClick={() => setOpen(false)}
          >
            Book a Demo <Arrow />
          </a>
        </nav>
      </header>
    </div>
  );
}
