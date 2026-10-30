"use client";

import { useEffect, useRef } from "react";
import { onThemeChange, prefersReducedMotion } from "@/lib/theme";

type Star = { x: number; y: number; r: number; li: number; tw: number; ts: number; c: number[] };
type Shot = { x: number; y: number; vx: number; vy: number; life: number; max: number };

const layers = [
  { n: 0.55, r: [0.4, 0.9], sp: 0.04, par: 0.015, a: 0.55 },
  { n: 0.3, r: [0.7, 1.4], sp: 0.08, par: 0.035, a: 0.75 },
  { n: 0.15, r: [1.1, 2.1], sp: 0.14, par: 0.07, a: 0.95 },
];
const tintD = [[255, 255, 255], [200, 222, 255], [170, 215, 255], [190, 215, 255]];
const tintL = [[31, 111, 224], [37, 99, 235], [14, 123, 194], [11, 18, 32]];

/** Full-page living star field with parallax, shooting stars and a cursor constellation. */
export default function SkyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const c = canvasRef.current!;
    const g = glowRef.current!;
    const x = c.getContext("2d")!;
    const reduce = prefersReducedMotion();
    let W = 0, H = 0, raf = 0;
    let stars: Star[] = [];
    const shoot: Shot[] = [];
    let mx = 0.5, my = 0.5, tmx = 0.5, tmy = 0.5, lastY = scrollY, curX = -999, curY = -999;
    let tint = tintD, light = false;
    const pick = () => tint[(Math.random() * tint.length) | 0];

    function build() {
      const D = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth;
      H = innerHeight;
      c.width = W * D;
      c.height = H * D;
      x.setTransform(D, 0, 0, D, 0, 0);
      // Fewer stars on small screens keeps phones smooth.
      const total = Math.min(900, Math.round((W * H) / (W < 700 ? 3600 : 2200)));
      stars = [];
      layers.forEach((L, li) => {
        for (let i = 0; i < total * L.n; i++)
          stars.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: L.r[0] + Math.random() * (L.r[1] - L.r[0]),
            li,
            tw: Math.random() * 6.28,
            ts: 0.6 + Math.random() * 1.8,
            c: pick(),
          });
      });
    }
    build();

    const offTheme = onThemeChange((l) => {
      light = l;
      tint = l ? tintL : tintD;
      stars.forEach((s) => (s.c = pick()));
    });

    const onMove = (e: PointerEvent) => {
      tmx = e.clientX / W;
      tmy = e.clientY / H;
      curX = e.clientX;
      curY = e.clientY;
      g.style.opacity = "1";
      g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    };
    const onLeave = () => {
      curX = curY = -999;
      g.style.opacity = "0";
    };
    addEventListener("resize", build);
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    function spawn() {
      const fromLeft = Math.random() < 0.5;
      shoot.push({
        x: fromLeft ? Math.random() * W * 0.5 : W * 0.5 + Math.random() * W * 0.5,
        y: Math.random() * H * 0.45,
        vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 5),
        vy: 3 + Math.random() * 3,
        life: 0,
        max: 55 + Math.random() * 30,
      });
    }
    let nextShot = performance.now() + 1200;

    function frame(t: number) {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      const dy = Math.max(-60, Math.min(60, scrollY - lastY));
      lastY = scrollY;
      mx += (tmx - mx) * 0.04;
      my += (tmy - my) * 0.04;
      x.clearRect(0, 0, W, H);
      const near: [number, number, number][] = [];
      for (const s of stars) {
        const L = layers[s.li];
        if (!reduce) {
          s.x += L.sp * 0.6;
          s.y += L.sp * 0.25 - dy * L.par;
        }
        if (s.x > W + 5) s.x -= W + 10;
        if (s.x < -5) s.x += W + 10;
        if (s.y > H + 5) s.y -= H + 10;
        if (s.y < -5) s.y += H + 10;
        const px = s.x + (mx - 0.5) * -60 * L.par * 4;
        const py = s.y + (my - 0.5) * -40 * L.par * 4;
        const tw = reduce ? 1 : 0.6 + 0.4 * Math.sin(t * 0.001 * s.ts + s.tw);
        const a = L.a * tw;
        const aa = light ? (s.li === 0 ? 0 : a * 0.35) : a;
        x.fillStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${aa})`;
        x.beginPath();
        x.arc(px, py, s.r, 0, 6.283);
        x.fill();
        if (s.r > 1.6 && !light) {
          x.fillStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${aa * 0.18})`;
          x.beginPath();
          x.arc(px, py, s.r * 3.2, 0, 6.283);
          x.fill();
        }
        if (s.li > 0 && curX > 0) {
          const d = Math.hypot(px - curX, py - curY);
          if (d < 150) near.push([px, py, d]);
        }
      }
      // constellation around the cursor
      if (near.length) {
        x.lineWidth = 0.7;
        for (let i = 0; i < near.length; i++) {
          const [ax, ay, ad] = near[i];
          x.strokeStyle = light ? `rgba(31,111,224,${(1 - ad / 150) * 0.45})` : `rgba(150,200,255,${(1 - ad / 150) * 0.5})`;
          x.beginPath();
          x.moveTo(ax, ay);
          x.lineTo(curX, curY);
          x.stroke();
          for (let j = i + 1; j < near.length; j++) {
            const [bx, by] = near[j];
            const d = Math.hypot(ax - bx, ay - by);
            if (d < 90) {
              x.strokeStyle = light ? `rgba(14,123,194,${(1 - d / 90) * 0.35})` : `rgba(55,142,247,${(1 - d / 90) * 0.35})`;
              x.beginPath();
              x.moveTo(ax, ay);
              x.lineTo(bx, by);
              x.stroke();
            }
          }
        }
      }
      // shooting stars
      if (!reduce && t > nextShot) {
        spawn();
        nextShot = t + 2500 + Math.random() * 4000;
      }
      for (let i = shoot.length - 1; i >= 0; i--) {
        const m = shoot[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life++;
        const k = Math.sin((Math.PI * m.life) / m.max);
        const tx = m.x - m.vx * 14, ty = m.y - m.vy * 14;
        const gr = x.createLinearGradient(m.x, m.y, tx, ty);
        gr.addColorStop(0, light ? `rgba(31,111,224,${0.9 * k})` : `rgba(255,255,255,${0.95 * k})`);
        gr.addColorStop(0.25, light ? `rgba(14,123,194,${0.45 * k})` : `rgba(140,220,255,${0.5 * k})`);
        gr.addColorStop(1, "rgba(55,142,247,0)");
        x.strokeStyle = gr;
        x.lineWidth = 2;
        x.lineCap = "round";
        x.beginPath();
        x.moveTo(m.x, m.y);
        x.lineTo(tx, ty);
        x.stroke();
        x.fillStyle = light ? `rgba(31,111,224,${k})` : `rgba(255,255,255,${k})`;
        x.beginPath();
        x.arc(m.x, m.y, 1.8, 0, 6.283);
        x.fill();
        if (m.life > m.max) shoot.splice(i, 1);
      }
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      offTheme();
      removeEventListener("resize", build);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <canvas id="sky" ref={canvasRef} aria-hidden="true" />
      <div id="glowcur" ref={glowRef} aria-hidden="true" />
    </>
  );
}
