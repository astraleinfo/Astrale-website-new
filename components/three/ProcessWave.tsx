"use client";

import { useThreeScene } from "./useThreeScene";

/** Flowing field of blue particles behind the process steps; the wave travels with scroll. */
export default function ProcessWave() {
  const ref = useThreeScene<HTMLDivElement>(
    ({ THREE, scene, camera, host }) => {
      camera.position.set(0, 3.2, 9);
      camera.lookAt(0, 0, 0);

      const small = innerWidth < 700;
      const COLS = small ? 70 : 140, ROWS = small ? 28 : 44, W = 26, D = 10;
      const n = COLS * ROWS;
      const pos = new Float32Array(n * 3);
      const base = new Float32Array(n * 2);
      for (let i = 0, k = 0; i < COLS; i++)
        for (let j = 0; j < ROWS; j++, k++) {
          const x = (i / (COLS - 1) - 0.5) * W, z = (j / (ROWS - 1) - 0.5) * D;
          base[k * 2] = x;
          base[k * 2 + 1] = z;
          pos[k * 3] = x;
          pos[k * 3 + 2] = z;
        }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uColorA: { value: new THREE.Color(0x378ef7) },
          uColorB: { value: new THREE.Color(0x9fd0ff) },
          uSize: { value: 2.4 * Math.min(devicePixelRatio || 1, 1.75) },
          uOpacity: { value: 0.85 },
        },
        vertexShader: `uniform float uSize;varying float vH;varying float vFade;
          void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
          gl_PointSize=uSize*(8./-mv.z);vH=position.y;vFade=1.-smoothstep(8.,13.,abs(position.x));}`,
        fragmentShader: `uniform vec3 uColorA;uniform vec3 uColorB;uniform float uOpacity;varying float vH;varying float vFade;
          void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.1,d);
          gl_FragColor=vec4(mix(uColorA,uColorB,clamp(vH*.8+.5,0.,1.)),a*uOpacity*vFade);}`,
      });
      scene.add(new THREE.Points(geo, mat));

      let scroll = 0;
      const onScroll = () => {
        const r = host.getBoundingClientRect();
        scroll = (innerHeight - r.top) / (innerHeight + r.height);
      };
      addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      return {
        update(t) {
          const s = scroll * 6;
          for (let k = 0; k < n; k++) {
            const x = base[k * 2], z = base[k * 2 + 1];
            pos[k * 3 + 1] =
              Math.sin(x * 0.35 + t * 0.9 + s) * 0.55 +
              Math.cos(z * 0.6 + t * 0.6) * 0.3 +
              Math.sin((x + z) * 0.2 - t * 0.4) * 0.25;
          }
          geo.attributes.position.needsUpdate = true;
        },
        theme(light) {
          mat.uniforms.uColorA.value.set(light ? 0x1f6fe0 : 0x378ef7);
          mat.uniforms.uColorB.value.set(light ? 0x6cb0ff : 0x9fd0ff);
          mat.uniforms.uOpacity.value = light ? 0.55 : 0.85;
        },
        dispose() {
          removeEventListener("scroll", onScroll);
        },
      };
    },
    { fov: 45, z: 9, maxDpr: 1.5 },
  );

  return <div className="process-3d" ref={ref} aria-hidden="true" />;
}
