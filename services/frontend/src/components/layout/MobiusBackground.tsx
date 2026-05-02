import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

const PARTICLE_COUNT = 12000;

function createParticleSwarm(container: HTMLDivElement) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.set(0, 0, 100);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    1.2, 0.6, 0.05
  );
  bloomPass.strength = 1.2;
  bloomPass.radius = 0.6;
  bloomPass.threshold = 0.05;
  composer.addPass(bloomPass);

  const geometry = new THREE.TetrahedronGeometry(0.25);
  const material = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const mesh = new THREE.InstancedMesh(geometry, material, PARTICLE_COUNT);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(mesh);

  const positions: THREE.Vector3[] = [];
  const initColor = new THREE.Color();
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    positions.push(new THREE.Vector3(
      (Math.random() - 0.5) * 100,
      (Math.random() - 0.5) * 100,
      (Math.random() - 0.5) * 100
    ));
    mesh.setColorAt(i, initColor.setHex(0x7c3aed));
  }

  const dummy = new THREE.Object3D();
  const target = new THREE.Vector3();
  const pColor = new THREE.Color();
  const startTime = performance.now() / 1000;
  let animId: number;

  const PARAMS = { scale: 82, twist: 2.5, flow: 0.45, thickness: 6.5, bloom: 0.65 };

  function animate() {
    animId = requestAnimationFrame(animate);
    const time = performance.now() / 1000 - startTime;

    const { scale, twist, flow, thickness, bloom } = PARAMS;
    const TAU = Math.PI * 2;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const u = (i + 0.5) / PARTICLE_COUNT;
      const g = i * 0.6180339887498949;
      const band = g - Math.floor(g);

      const t = time * flow;
      const a = TAU * u;
      const s1 = Math.sin(a + t * 0.35);
      const c1 = Math.cos(a + t * 0.35);
      const s2 = Math.sin((a + t * 0.35) * 2.0);

      const den = 1.0 + s1 * s1;
      const r = scale / den;

      const bx = c1 * r;
      const by = s1 * c1 * r * 0.9;
      const bz = scale * 0.14 * Math.sin(a * 3.0 - t * 0.8) + scale * 0.08 * s2 * bloom;

      const phi = TAU * band + t * 0.75 + twist * Math.sin(a * 0.5 + t * 0.2);
      const halfTwist = 0.5 * (a + t * 0.35);

      const ring = thickness * (
        0.55 + 0.28 * Math.sin(a * 5.0 - t * 1.3) +
        0.17 * Math.cos(a * 9.0 + t * 0.7) * bloom
      );

      const cp = Math.cos(phi);
      const sp = Math.sin(phi);
      const ch = Math.cos(halfTwist);
      const sh = Math.sin(halfTwist);

      const ox = ring * cp * ch;
      const oy = ring * sp;
      const oz = ring * cp * sh;

      const drift = 1.0 + 0.08 * Math.sin(a * 13.0 + t) + 0.05 * Math.cos(a * 21.0 - t * 1.7);

      target.set(
        (bx + ox + scale * 0.05 * Math.sin(phi * 2.0 + a * 4.0 + t)) * drift,
        (by + oy + scale * 0.04 * Math.cos(phi * 2.0 - a * 3.0 - t * 0.6)) * drift,
        (bz + oz + scale * 0.06 * Math.sin(a * 7.0 + phi - t * 0.5) * bloom) * drift
      );

      // Purple/magenta outer → cyan/blue inner (hue 0.50 → 0.85)
      const rawH = band * 0.35 + 0.08 * Math.sin(a * 2.0 - t * 0.4) + 0.50;
      const hue = rawH - Math.floor(rawH);
      const sat = 0.85 + 0.12 * Math.abs(Math.sin(phi + a));
      const lit = 0.32 + 0.14 * Math.sin(phi - t * 0.3) + 0.06 * Math.cos(a * 6.0 + t);
      pColor.setHSL(hue, sat, lit);

      positions[i].lerp(target, 0.1);
      dummy.position.copy(positions[i]);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, pColor);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    composer.render();
  }

  animate();

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', onResize);

  return () => {
    cancelAnimationFrame(animId);
    window.removeEventListener('resize', onResize);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    if (container.contains(renderer.domElement)) {
      container.removeChild(renderer.domElement);
    }
  };
}

const css = `
.mobius-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  opacity: 0.88;
}
`;

export default function MobiusBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    return createParticleSwarm(el);
  }, []);

  return (
    <>
      <style>{css}</style>
      <div ref={containerRef} className="mobius-bg" />
    </>
  );
}
