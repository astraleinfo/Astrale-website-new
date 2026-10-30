"use client";

import { useThreeScene } from "./useThreeScene";

/** 3D star streaks rushing toward the viewer behind the CTA band; speeds up on hover. */
export default function WarpTunnel() {
  const ref = useThreeScene<HTMLDivElement>(
    ({ THREE, scene, host, reduce }) => {
      const N = innerWidth < 700 ? 500 : 1100, DEPTH = 60;
      const stars = Array.from({ length: N }, () => {
        const a = Math.random() * Math.PI * 2, r = 1.2 + Math.random() * 9;
        return { x: Math.cos(a) * r, y: Math.sin(a) * r, z: -Math.random() * DEPTH };
      });
      const pos = new Float32Array(N * 6);
      const col = new Float32Array(N * 6);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      const mat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
      scene.add(new THREE.LineSegments(geo, mat));

      const blue = new THREE.Color(0x378ef7), white = new THREE.Color(0xdcecff);
      let speed = reduce ? 0 : 10, target = speed;
      const band = host.parentElement!;
      const fast = () => (target = reduce ? 0 : 38);
      const slow = () => (target = reduce ? 0 : 10);
      band.addEventListener("pointerenter", fast);
      band.addEventListener("pointerleave", slow);

      return {
        update(_t, dt) {
          speed += (target - speed) * 0.05;
          const trail = 0.15 + speed * 0.04;
          for (let i = 0; i < N; i++) {
            const s = stars[i];
            s.z += speed * dt;
            if (s.z > 6) s.z -= DEPTH;
            const k = i * 6, depthMix = Math.min(1, (s.z + DEPTH) / DEPTH);
            pos[k] = s.x; pos[k + 1] = s.y; pos[k + 2] = s.z;
            pos[k + 3] = s.x; pos[k + 4] = s.y; pos[k + 5] = s.z - trail;
            const c = blue.clone().lerp(white, depthMix);
            col[k] = c.r * depthMix; col[k + 1] = c.g * depthMix; col[k + 2] = c.b * depthMix;
            col[k + 3] = 0; col[k + 4] = 0; col[k + 5] = 0;
          }
          geo.attributes.position.needsUpdate = true;
          geo.attributes.color.needsUpdate = true;
        },
        dispose() {
          band.removeEventListener("pointerenter", fast);
          band.removeEventListener("pointerleave", slow);
        },
      };
    },
    { fov: 70, z: 6, maxDpr: 1.5 },
  );

  return <div className="warp-3d" ref={ref} aria-hidden="true" />;
}
