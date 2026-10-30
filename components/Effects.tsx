"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/theme";
import { track } from "@/lib/analytics";

/**
 * Page-wide behaviours from the design: glass spotlight + tilt, magnetic buttons,
 * scroll reveals, photo parallax, the process rail, and GA click tracking.
 */
export default function Effects() {
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(
      t: Window | Document | HTMLElement,
      ev: K,
      fn: (e: WindowEventMap[K]) => void,
      opts?: AddEventListenerOptions,
    ) => {
      t.addEventListener(ev, fn as EventListener, opts);
      cleanups.push(() => t.removeEventListener(ev, fn as EventListener));
    };

    // spotlight + tilt + magnetic (pointer devices only)
    if (matchMedia("(hover:hover)").matches) {
      on(document, "pointermove", (e) => {
        const g = (e.target as Element)?.closest?.(".glass") as HTMLElement | null;
        if (!g) return;
        const r = g.getBoundingClientRect();
        const px = e.clientX - r.left, py = e.clientY - r.top;
        g.style.setProperty("--mx", px + "px");
        g.style.setProperty("--my", py + "px");
        if (!reduce && g.classList.contains("tilt")) {
          const rx = (py / r.height - 0.5) * -5, ry = (px / r.width - 0.5) * 6;
          g.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        }
      });
      document.querySelectorAll<HTMLElement>(".glass").forEach((g) =>
        on(g, "pointerleave", () => (g.style.transform = "")),
      );
      if (!reduce)
        document.querySelectorAll<HTMLElement>(".mag").forEach((b) => {
          on(b, "pointermove", (e) => {
            const r = b.getBoundingClientRect();
            b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
          });
          on(b, "pointerleave", () => (b.style.transform = ""));
        });
    }

    // reveal: content is visible at rest and animates in when it enters the viewport
    if (!reduce && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((en) => {
            if (en.isIntersecting && en.boundingClientRect.top > 0) {
              en.target.classList.add("go");
              io.unobserve(en.target);
            }
          }),
        { threshold: 0.12 },
      );
      document.querySelectorAll(".rv").forEach((el) => {
        if (el.getBoundingClientRect().top > innerHeight) io.observe(el);
      });
      cleanups.push(() => io.disconnect());
    }

    // process rail fills as you scroll past the steps
    const steps = document.getElementById("steps");
    const fill = document.getElementById("railfill");
    if (steps && fill) {
      const stepEls = [...steps.querySelectorAll(".step")];
      const rail = () => {
        const r = steps.getBoundingClientRect();
        let p = (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.3);
        p = Math.max(0, Math.min(1, p));
        fill.style.width = p * 100 + "%";
        stepEls.forEach((s, i) => s.classList.toggle("on", p >= i / (stepEls.length - 1) - 0.02 && p > 0));
      };
      on(window, "scroll", rail, { passive: true });
      rail();
    }

    // photo parallax
    if (!reduce) {
      const imgs = [...document.querySelectorAll<HTMLElement>(".shot img")];
      const par = () => {
        const vh = innerHeight;
        imgs.forEach((im) => {
          const r = im.parentElement!.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          const k = (r.top + r.height / 2 - vh / 2) / vh;
          im.style.translate = `0 ${(-k * 28).toFixed(1)}px`;
        });
      };
      on(window, "scroll", par, { passive: true });
      par();
    }

    // GA4: CTA clicks, phone/email taps and section views
    on(document, "click", (e) => {
      const a = (e.target as Element)?.closest?.("a") as HTMLAnchorElement | null;
      if (!a) return;
      const name = a.dataset.track;
      const href = a.getAttribute("href") ?? "";
      if (name) track("cta_click", { cta: name });
      else if (href.startsWith("tel:")) track("phone_click", { location: a.closest("section,footer,header")?.id || "page" });
      else if (href.startsWith("mailto:")) track("email_click");
      else if (/^https?:/.test(href)) track("outbound_click", { url: href });
    });
    if ("IntersectionObserver" in window) {
      const seen = new Set<string>();
      const so = new IntersectionObserver(
        (es) =>
          es.forEach((en) => {
            const id = (en.target as HTMLElement).id;
            if (en.isIntersecting && !seen.has(id)) {
              seen.add(id);
              track("section_view", { section: id });
            }
          }),
        { threshold: 0.4 },
      );
      document.querySelectorAll("main section[id]").forEach((s) => so.observe(s));
      cleanups.push(() => so.disconnect());
    }

    return () => cleanups.forEach((f) => f());
  }, []);

  return null;
}
