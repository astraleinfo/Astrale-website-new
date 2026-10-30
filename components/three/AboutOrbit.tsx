"use client";

import { useThreeScene } from "./useThreeScene";

/** Glossy core in a wireframe cage with three tilted orbits: "one team from sketch to server". */
export default function AboutOrbit() {
  const ref = useThreeScene<HTMLDivElement>(
    ({ THREE, scene, camera, pointer }) => {
      camera.position.set(0, 0, 9);
      scene.add(new THREE.AmbientLight(0xffffff, 0.55));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(4, 5, 6);
      const rim = new THREE.PointLight(0x378ef7, 30, 20);
      rim.position.set(-4, -2, 3);
      scene.add(key, rim);

      const world = new THREE.Group();
      scene.add(world);

      const coreMat = new THREE.MeshPhysicalMaterial({ color: 0x378ef7, roughness: 0.15, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 });
      const core = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 64), coreMat);
      world.add(core);

      const cageMat = new THREE.MeshBasicMaterial({ color: 0x6cc8ff, wireframe: true, transparent: true, opacity: 0.35 });
      const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 1), cageMat);
      world.add(cage);

      const ringMat = new THREE.MeshBasicMaterial({ color: 0x8fc2ff, transparent: true, opacity: 0.45 });
      const satMats = [
        new THREE.MeshPhysicalMaterial({ color: 0xf3f6fb, roughness: 0.2, clearcoat: 1 }),
        new THREE.MeshPhysicalMaterial({ color: 0x0b1220, roughness: 0.25, metalness: 0.3, clearcoat: 1 }),
        new THREE.MeshPhysicalMaterial({ color: 0x6cc8ff, roughness: 0.15, clearcoat: 1 }),
      ];
      const satGeos = [
        new THREE.BoxGeometry(0.42, 0.42, 0.42),
        new THREE.OctahedronGeometry(0.3),
        new THREE.TorusGeometry(0.2, 0.08, 16, 48),
      ];
      const orbits = [
        { r: 2.4, tilt: [1.2, 0.2, 0], speed: 0.45 },
        { r: 2.9, tilt: [0.5, -0.6, 0.3], speed: -0.32 },
        { r: 3.35, tilt: [1.9, 0.9, -0.2], speed: 0.24 },
      ].map((o, i) => {
        const g = new THREE.Group();
        g.rotation.set(o.tilt[0], o.tilt[1], o.tilt[2]);
        g.add(new THREE.Mesh(new THREE.TorusGeometry(o.r, 0.008, 8, 200), ringMat));
        const sat = new THREE.Mesh(satGeos[i], satMats[i]);
        g.add(sat);
        world.add(g);
        return { ...o, sat, phase: i * 2.1 };
      });

      // faint dust around the system
      const dust: number[] = [];
      for (let i = 0; i < 260; i++) {
        const v = new THREE.Vector3().randomDirection().multiplyScalar(2 + Math.random() * 2.6);
        dust.push(v.x, v.y, v.z);
      }
      const dg = new THREE.BufferGeometry();
      dg.setAttribute("position", new THREE.Float32BufferAttribute(dust, 3));
      const dustMat = new THREE.PointsMaterial({ color: 0x8fc2ff, size: 0.035, transparent: true, opacity: 0.7 });
      world.add(new THREE.Points(dg, dustMat));

      let px = 0, py = 0;
      return {
        update(t) {
          px += (pointer.x - px) * 0.05;
          py += (pointer.y - py) * 0.05;
          world.rotation.y = px * 0.35;
          world.rotation.x = py * 0.2;
          cage.rotation.y = t * 0.15;
          cage.rotation.x = t * 0.08;
          core.scale.setScalar(1 + Math.sin(t * 1.4) * 0.025);
          for (const o of orbits) {
            const a = t * o.speed + o.phase;
            o.sat.position.set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0);
            o.sat.rotation.x = t * 0.8;
            o.sat.rotation.y = t * 0.6;
          }
        },
        resize(w) {
          camera.position.z = w < 260 ? 12.5 : w < 380 ? 10.5 : 9;
        },
        theme(light) {
          cageMat.color.set(light ? 0x1f6fe0 : 0x6cc8ff);
          cageMat.opacity = light ? 0.25 : 0.35;
          ringMat.color.set(light ? 0x1f6fe0 : 0x8fc2ff);
          ringMat.opacity = light ? 0.3 : 0.45;
          dustMat.color.set(light ? 0x1f6fe0 : 0x8fc2ff);
          satMats[0].color.set(light ? 0xdbe7f8 : 0xf3f6fb);
        },
      };
    },
    { fov: 40, z: 9 },
  );

  return <div className="about-3d" ref={ref} aria-hidden="true" />;
}
