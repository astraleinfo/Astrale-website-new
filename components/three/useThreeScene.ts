"use client";

import { useEffect, useRef } from "react";
import type * as ThreeNS from "three";
import { onThemeChange, prefersReducedMotion } from "@/lib/theme";

export type SceneCtx = {
  THREE: typeof ThreeNS;
  scene: ThreeNS.Scene;
  camera: ThreeNS.PerspectiveCamera;
  renderer: ThreeNS.WebGLRenderer;
  host: HTMLElement;
  reduce: boolean;
  /** Pointer position over the host, -1..1 on each axis (eased by the scene). */
  pointer: { x: number; y: number };
};

export type SceneHandlers = {
  update: (t: number, dt: number) => void;
  resize?: (w: number, h: number) => void;
  theme?: (light: boolean) => void;
  dispose?: () => void;
};

/**
 * Mounts a three.js scene into the returned ref's element. three.js is only downloaded
 * once the element is near the viewport, rendering pauses while it is off-screen, and
 * everything is disposed on unmount.
 */
export function useThreeScene<T extends HTMLElement>(
  setup: (ctx: SceneCtx) => SceneHandlers,
  opts: { fov?: number; z?: number; maxDpr?: number; waitFonts?: boolean } = {},
) {
  const ref = useRef<T>(null);
  const setupRef = useRef(setup);
  const { fov = 40, z = 8, maxDpr = 1.75, waitFonts = false } = opts;

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let disposed = false;
    let teardown = () => {};

    const start = () =>
      Promise.all([import("three"), waitFonts ? document.fonts.ready : null]).then(([THREE]) => {
        if (disposed) return;
        let renderer: ThreeNS.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
        } catch {
          return; // no WebGL: the section's CSS fallback stays visible
        }
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, maxDpr));
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200);
        camera.position.z = z;
        const pointer = { x: 0, y: 0 };
        const ctx: SceneCtx = { THREE, scene, camera, renderer, host, reduce: prefersReducedMotion(), pointer };
        const h = setupRef.current(ctx);

        const onMove = (e: PointerEvent) => {
          const r = host.getBoundingClientRect();
          pointer.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
          pointer.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
        };
        addEventListener("pointermove", onMove, { passive: true });

        const resize = () => {
          const w = host.clientWidth, hh = host.clientHeight;
          if (!w || !hh) return;
          renderer.setSize(w, hh, false);
          camera.aspect = w / hh;
          camera.updateProjectionMatrix();
          h.resize?.(w, hh);
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(host);

        let visible = true;
        const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting));
        io.observe(host);
        const offTheme = h.theme ? onThemeChange(h.theme) : () => {};

        let last = performance.now(), t = 0, raf = 0;
        const frame = () => {
          raf = requestAnimationFrame(frame);
          const now = performance.now();
          const dt = Math.min(0.1, (now - last) / 1000);
          last = now;
          if (!visible || document.hidden) return;
          if (!ctx.reduce) t += dt;
          h.update(t, dt);
          renderer.render(scene, camera);
        };
        frame();
        host.classList.add("ready");

        teardown = () => {
          cancelAnimationFrame(raf);
          offTheme();
          io.disconnect();
          ro.disconnect();
          removeEventListener("pointermove", onMove);
          h.dispose?.();
          scene.traverse((o) => {
            const m = o as ThreeNS.Mesh;
            m.geometry?.dispose();
            const mat = m.material as ThreeNS.Material | ThreeNS.Material[] | undefined;
            (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
          });
          renderer.domElement.remove();
          renderer.dispose();
        };
      });

    // Wait until the section is close to the viewport before downloading three.js.
    const near = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          near.disconnect();
          start();
        }
      },
      { rootMargin: "300px" },
    );
    near.observe(host);

    return () => {
      disposed = true;
      near.disconnect();
      teardown();
    };
  }, [fov, z, maxDpr, waitFonts]);

  return ref;
}
