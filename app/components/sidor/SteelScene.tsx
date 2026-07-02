"use client";

// Ferrik — Three.js scene for the homepage slideshow. Ported from ferrik-3d.jsx.
// Renders one brushed-steel object, slowly auto-rotating; swapping `kind`
// crossfades the old object out and the new one in.

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import * as THREE from "three";
import { BUILDERS, disposeObject } from "./steel-builders";

interface SceneState {
  scene?: THREE.Scene;
  camera?: THREE.PerspectiveCamera;
  renderer?: THREE.WebGLRenderer;
  currentObj?: THREE.Object3D | null;
  currentKind?: string | null;
  raf?: number | null;
  lastTime?: number;
  fadeFrom?: THREE.Object3D | null;
  fadeTo?: THREE.Object3D | null;
  fadeStart?: number;
  fadeDuration?: number;
}

export function SteelScene({ kind = "shield", style = {} }: { kind?: string; style?: CSSProperties }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<SceneState>({});

  // Set up scene once
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0.2, 5.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    wrap.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block;";

    // Lighting — studio rig
    scene.add(new THREE.HemisphereLight(0xffffff, 0x0a0a0a, 0.6));

    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(3, 4, 4);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xb8954a, 0.7); // warm amber fill
    fill.position.set(-2.5, -1, 2);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xffffff, 1.0);
    rim.position.set(-2, 2, -3);
    scene.add(rim);

    const initObj = (BUILDERS[kind] ?? BUILDERS.shield)(1);
    scene.add(initObj);

    stateRef.current = {
      scene, camera, renderer,
      currentObj: initObj,
      currentKind: kind,
      raf: null,
      lastTime: 0,
      fadeFrom: null,
      fadeTo: null,
      fadeStart: 0,
      fadeDuration: 450,
    };

    // Resize check inside the loop — canonical Three.js pattern.
    const resizeIfNeeded = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (w <= 0 || h <= 0) return;
      const dpr = renderer.getPixelRatio();
      const curW = Math.round(renderer.domElement.width / dpr);
      const curH = Math.round(renderer.domElement.height / dpr);
      if (curW !== w || curH !== h) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    };
    resizeIfNeeded();
    const ro = new ResizeObserver(resizeIfNeeded);
    ro.observe(wrap);

    const animate = (t: number) => {
      const s = stateRef.current;
      if (!s || !s.scene) return;
      const dt = s.lastTime ? (t - s.lastTime) / 1000 : 0.016;
      s.lastTime = t;

      resizeIfNeeded();

      if (s.currentObj) {
        s.currentObj.rotation.y += dt * 0.4; // slow
        if (s.currentKind === "scarf") {
          s.currentObj.rotation.x = Math.sin(t * 0.0005) * 0.08;
        }
      }
      if (s.fadeFrom) s.fadeFrom.rotation.y += dt * 0.4;

      // Crossfade
      if (s.fadeFrom && s.fadeTo) {
        const k = Math.min(1, (performance.now() - (s.fadeStart ?? 0)) / (s.fadeDuration ?? 450));
        const eased = k * k * (3 - 2 * k);
        s.fadeFrom.traverse((n) => {
          const m = (n as THREE.Mesh).material as THREE.Material & { opacity?: number };
          if (m && "opacity" in m) m.opacity = 1 - eased;
        });
        s.fadeTo.traverse((n) => {
          const m = (n as THREE.Mesh).material as THREE.Material & { opacity?: number };
          if (m && "opacity" in m) {
            const ud = n.userData as { maxOpacity?: number };
            const max = ud.maxOpacity ?? m.opacity ?? 1;
            if (ud.maxOpacity == null) ud.maxOpacity = max;
            m.opacity = (ud.maxOpacity ?? 1) * eased;
          }
        });
        if (k >= 1) {
          s.scene.remove(s.fadeFrom);
          disposeObject(s.fadeFrom);
          s.fadeFrom = null;
          s.currentObj = s.fadeTo;
          s.fadeTo = null;
        }
      }

      renderer.render(s.scene, camera);
      s.raf = requestAnimationFrame(animate);
    };
    stateRef.current.raf = requestAnimationFrame(animate);

    return () => {
      const s = stateRef.current;
      if (s.raf) cancelAnimationFrame(s.raf);
      ro.disconnect();
      for (const obj of [s.currentObj, s.fadeFrom, s.fadeTo]) {
        if (obj) {
          scene.remove(obj);
          disposeObject(obj);
        }
      }
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      stateRef.current = {};
    };
    // Run once on mount; `kind` swaps are handled by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap object when `kind` changes
  useEffect(() => {
    const s = stateRef.current;
    if (!s || !s.scene || s.currentKind === kind) return;
    // Finish any in-progress crossfade instantly
    if (s.fadeFrom) { s.scene.remove(s.fadeFrom); disposeObject(s.fadeFrom); s.fadeFrom = null; }
    if (s.fadeTo) { s.scene.remove(s.fadeTo); disposeObject(s.fadeTo); s.fadeTo = null; }
    const next = (BUILDERS[kind] ?? BUILDERS.shield)(0);
    s.scene.add(next);
    s.fadeFrom = s.currentObj ?? null;
    s.fadeTo = next;
    s.fadeStart = performance.now();
    s.currentKind = kind;
  }, [kind]);

  return (
    <div ref={wrapRef} style={{ width: "100%", height: "100%", position: "relative", ...style }} />
  );
}
