"use client";

import { useEffect, useRef } from "react";
import { onThemeChange, prefersReducedMotion } from "@/lib/theme";

type Spec = {
  geo: "box" | "sphere" | "torus" | "pill" | "coin";
  mat: "blue" | "navy" | "white" | "sky";
  pos: [number, number, number];
  s: number;
  speed: number;
};

// Glossy shapes arranged around the edges so the phone mockup in the centre never hides them all.
const specs: Spec[] = [
  { geo: "box", mat: "blue", pos: [-1.95, 0.5, -0.2], s: 0.85, speed: 0.5 },
  { geo: "pill", mat: "sky", pos: [-2.05, -0.55, 0.3], s: 0.62, speed: 0.6 },
  { geo: "sphere", mat: "navy", pos: [-1.55, 1.2, -1.2], s: 0.26, speed: 0.9 },
  { geo: "sphere", mat: "white", pos: [1.95, 1.0, -0.6], s: 0.55, speed: 0.7 },
  { geo: "torus", mat: "navy", pos: [2.0, -0.45, 0.1], s: 0.6, speed: 0.4 },
  { geo: "sphere", mat: "blue", pos: [1.4, -1.1, 0.5], s: 0.3, speed: 0.8 },
  { geo: "coin", mat: "blue", pos: [0.15, 2.2, -0.9], s: 0.45, speed: 0.55 },
];

/** Floating 3D shapes in Astrale navy, blue and white behind the hero phone mockup. */
export default function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current!;
    let disposed = false;
    let cleanup = () => {};

    Promise.all([
      import("three"),
      import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
      import("three/examples/jsm/environments/RoomEnvironment.js"),
    ]).then(([THREE, { RoundedBoxGeometry }, { RoomEnvironment }]) => {
      if (disposed) return;
      const reduce = prefersReducedMotion();
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return; // no WebGL: the panel gradient and phone mockup still render
      }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      cam.position.set(0, 0, 8);

      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(3, 4, 5);
      scene.add(key, new THREE.AmbientLight(0xffffff, 0.35));

      const mats = {
        blue: new THREE.MeshPhysicalMaterial({ color: 0x378ef7, roughness: 0.18, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08 }),
        navy: new THREE.MeshPhysicalMaterial({ color: 0x0b1220, roughness: 0.25, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 }),
        white: new THREE.MeshPhysicalMaterial({ color: 0xf3f6fb, roughness: 0.2, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06 }),
        sky: new THREE.MeshPhysicalMaterial({ color: 0x9fcbff, roughness: 0.12, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.9 }),
      };
      const geos = {
        box: new RoundedBoxGeometry(1, 1, 1, 6, 0.22),
        sphere: new THREE.SphereGeometry(0.5, 48, 48),
        torus: new THREE.TorusGeometry(0.42, 0.17, 32, 96),
        pill: new THREE.CapsuleGeometry(0.28, 0.6, 12, 32),
        coin: new THREE.CylinderGeometry(0.5, 0.5, 0.16, 64),
      };

      const group = new THREE.Group();
      scene.add(group);
      const items = specs.map((sp, i) => {
        const m = new THREE.Mesh(geos[sp.geo], mats[sp.mat]);
        m.position.set(...sp.pos);
        m.scale.setScalar(sp.s);
        m.rotation.set(i * 0.7, i * 1.1, i * 0.3);
        group.add(m);
        return { m, base: new THREE.Vector3(...sp.pos), sp, phase: i * 1.3 };
      });

      let tx = 0, ty = 0, cx = 0, cy = 0;
      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      addEventListener("pointermove", onMove, { passive: true });

      let narrow = false;
      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        renderer.setSize(w, h, false);
        cam.aspect = w / h;
        narrow = w < 520;
        // Pull the camera back on narrow panels so edge shapes stay in frame.
        cam.position.z = narrow ? 10.5 : 8;
        group.scale.setScalar(narrow ? Math.max(0.62, w / 520) : 1);
        cam.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      let visible = true;
      const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting));
      io.observe(host);

      const offTheme = onThemeChange((light) => {
        renderer.toneMappingExposure = light ? 1.15 : 1.05;
        mats.navy.color.set(light ? 0x0b1220 : 0x1a2742);
      });

      const start = performance.now();
      let raf = 0;
      const frame = () => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) return;
        const t = reduce ? 0 : (performance.now() - start) / 1000;
        cx += (tx - cx) * 0.04;
        cy += (ty - cy) * 0.04;
        group.rotation.y = cx * 0.25;
        group.rotation.x = cy * 0.15;
        for (const it of items) {
          it.m.position.y = it.base.y + Math.sin(t * it.sp.speed + it.phase) * 0.18;
          it.m.position.x = it.base.x + Math.cos(t * it.sp.speed * 0.7 + it.phase) * 0.08;
          it.m.rotation.x += reduce ? 0 : 0.003 * it.sp.speed;
          it.m.rotation.y += reduce ? 0 : 0.005 * it.sp.speed;
        }
        renderer.render(scene, cam);
      };
      frame();
      host.classList.add("ready");

      cleanup = () => {
        cancelAnimationFrame(raf);
        offTheme();
        io.disconnect();
        ro.disconnect();
        removeEventListener("pointermove", onMove);
        Object.values(geos).forEach((g) => g.dispose());
        Object.values(mats).forEach((m) => m.dispose());
        envTex.dispose();
        pmrem.dispose();
        renderer.domElement.remove();
        renderer.dispose();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div className="hero-scene" ref={hostRef} aria-hidden="true" />;
}
