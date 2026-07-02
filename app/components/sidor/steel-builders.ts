// Sidor — Three.js builders for the homepage hero fire pits. Each returns a
// THREE.Object3D ready to add to the scene; all share one brushed-steel
// material so they read as one product family. Every pit carries an ember
// core (emissive coal bed + warm point light) so the laser-cut voids glow.
//
// Builders take the initial `opacity` (0 when crossfading in) and stamp
// `userData.maxOpacity` on every mesh — SteelScene's crossfade reads it to
// know each mesh's full opacity.

import * as THREE from "three";

const EMBER = 0xe8551f; // SIDOR.ember — hot coal glow

export function makeSteelMaterial(opacity = 1) {
  return new THREE.MeshStandardMaterial({
    color: 0xc8c8c8,
    metalness: 0.92,
    roughness: 0.38,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
  });
}

function makeEmberMaterial(opacity: number, full = 0.9) {
  return new THREE.MeshBasicMaterial({
    color: EMBER,
    transparent: true,
    opacity: opacity * full,
  });
}

// Stamp userData.maxOpacity so the SteelScene crossfade can restore each
// mesh to its intended opacity (meshes built with opacity=0 would otherwise
// fade in to 0). Call last in every builder.
function finalize(group: THREE.Group): THREE.Group {
  group.traverse((n) => {
    const mesh = n as THREE.Mesh;
    if (mesh.isMesh && mesh.userData.maxOpacity == null) {
      mesh.userData.maxOpacity = 1;
    }
  });
  return group;
}

// --- shape helpers -----------------------------------------------------------

// Rectangular void rotated `rot` radians around its centre.
function addRotRectHole(shape: THREE.Shape, cx: number, cy: number, w: number, h: number, rot = 0) {
  const hw = w / 2, hh = h / 2;
  const corners: [number, number][] = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
  const path = new THREE.Path();
  corners.forEach(([x, y], i) => {
    const rx = cx + x * Math.cos(rot) - y * Math.sin(rot);
    const ry = cy + x * Math.sin(rot) + y * Math.cos(rot);
    if (i === 0) path.moveTo(rx, ry);
    else path.lineTo(rx, ry);
  });
  path.closePath();
  shape.holes.push(path);
}

// Card-suit diamond void.
function addDiamondHole(shape: THREE.Shape, cx: number, cy: number, w: number, h: number) {
  const path = new THREE.Path();
  path.moveTo(cx, cy + h / 2);
  path.lineTo(cx + w / 2, cy);
  path.lineTo(cx, cy - h / 2);
  path.lineTo(cx - w / 2, cy);
  path.closePath();
  shape.holes.push(path);
}

// The Sidor angular flame (same geometry as the logo glyph), as a void.
function addFlameHole(shape: THREE.Shape, cx: number, cy: number, scale = 1) {
  const pts: [number, number][] = [
    [0, 0.34], [0.17, 0.05], [0.065, 0.05], [0.22, -0.34],
    [-0.22, -0.34], [-0.065, 0.05], [-0.17, 0.05],
  ];
  const path = new THREE.Path();
  pts.forEach(([x, y], i) => {
    if (i === 0) path.moveTo(cx + x * scale, cy + y * scale);
    else path.lineTo(cx + x * scale, cy + y * scale);
  });
  path.closePath();
  shape.holes.push(path);
}

// Glowing coal bed + warm point light — the ember core every pit shares.
function addEmberCore(
  group: THREE.Group,
  opacity: number,
  coalGeo: THREE.BufferGeometry,
  coalY: number,
  lightY: number,
  intensity = 2.2,
) {
  const coals = new THREE.Mesh(coalGeo, makeEmberMaterial(opacity));
  coals.position.y = coalY;
  coals.userData.maxOpacity = 0.9;
  group.add(coals);

  const light = new THREE.PointLight(EMBER, intensity, 6, 1.6);
  light.position.set(0, lightY, 0);
  group.add(light);

  return coals;
}

// --- builders ----------------------------------------------------------------

// Royal Flush — tapered square pit; every wall carries a fanned five-card
// hand cut clean through, crowned by three diamond pips. The flagship.
function buildRoyalFlush(opacity: number) {
  const group = new THREE.Group();
  const mat = makeSteelMaterial(opacity);

  // One trapezoid wall, reused four times around the pit.
  const wt = 1.08, wb = 0.85, hh = 0.65; // top/bottom half-widths, half-height
  const makeWall = () => {
    const shape = new THREE.Shape();
    shape.moveTo(-wt, hh);
    shape.lineTo(wt, hh);
    shape.lineTo(wb, -hh);
    shape.lineTo(-wb, -hh);
    shape.closePath();

    // Fanned five-card hand — cards pivot from below the wall.
    const R = 0.75;
    const pivotY = -0.85;
    for (let i = -2; i <= 2; i++) {
      const a = i * (Math.PI / 12); // 15° steps
      addRotRectHole(shape, Math.sin(a) * R, pivotY + Math.cos(a) * R, 0.26, 0.40, -a);
    }

    // Diamond pips across the chief.
    addDiamondHole(shape, 0, 0.36, 0.20, 0.28);
    addDiamondHole(shape, -0.44, 0.36, 0.13, 0.19);
    addDiamondHole(shape, 0.44, 0.36, 0.13, 0.19);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.06, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012,
      bevelSegments: 2, curveSegments: 6,
    });
    geo.center();
    return new THREE.Mesh(geo, mat);
  };

  // Four walls, tilted so the pit flares open at the top.
  for (let i = 0; i < 4; i++) {
    const pivot = new THREE.Group();
    const wall = makeWall();
    wall.position.z = 0.85;
    wall.rotation.x = 0.18; // top leans outward
    pivot.add(wall);
    pivot.rotation.y = i * (Math.PI / 2);
    group.add(pivot);
  }

  // Base plate + legs.
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 1.6), mat);
  base.position.y = -0.68;
  group.add(base);
  for (const [x, z] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.3, 0.1), mat);
    leg.position.set(x, -0.86, z);
    group.add(leg);
  }

  addEmberCore(group, opacity, new THREE.BoxGeometry(1.4, 0.08, 1.4), -0.52, -0.1, 2.4);

  group.position.y = 0.1;
  group.scale.setScalar(0.98);
  return finalize(group);
}

// Hexagon — six-panel prism pit; each panel carries the Sidor flame cut
// through, vent slots along the base for draw.
function buildHexagon(opacity: number) {
  const group = new THREE.Group();
  const mat = makeSteelMaterial(opacity);

  const side = 1.02;           // panel width = hexagon side
  const apothem = side * (Math.sqrt(3) / 2);
  const hh = 0.575;            // half panel height

  const makePanel = () => {
    const shape = new THREE.Shape();
    shape.moveTo(-side / 2, hh);
    shape.lineTo(side / 2, hh);
    shape.lineTo(side / 2, -hh);
    shape.lineTo(-side / 2, -hh);
    shape.closePath();

    addFlameHole(shape, 0, 0.06, 0.9);
    for (const x of [-0.3, 0, 0.3]) {
      addRotRectHole(shape, x, -0.42, 0.2, 0.065);
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.055, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01,
      bevelSegments: 2, curveSegments: 4,
    });
    geo.center();
    return new THREE.Mesh(geo, mat);
  };

  for (let i = 0; i < 6; i++) {
    const angle = i * (Math.PI / 3);
    const panel = makePanel();
    panel.position.set(Math.sin(angle) * apothem, 0, Math.cos(angle) * apothem);
    panel.rotation.y = angle;
    group.add(panel);
  }

  // Hexagonal base plate (cylinder with 6 radial segments) + three legs.
  const base = new THREE.Mesh(new THREE.CylinderGeometry(side, side, 0.06, 6), mat);
  base.rotation.y = Math.PI / 6;
  base.position.y = -0.58;
  group.add(base);
  for (const deg of [90, 210, 330]) {
    const a = (deg * Math.PI) / 180;
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.28, 0.09), mat);
    leg.position.set(Math.cos(a) * 0.75, -0.74, Math.sin(a) * 0.75);
    group.add(leg);
  }

  const coals = addEmberCore(
    group, opacity, new THREE.CylinderGeometry(0.8, 0.8, 0.08, 6), -0.42, 0, 2.2,
  );
  coals.rotation.y = Math.PI / 6;

  group.position.y = 0.05;
  return finalize(group);
}

// Portable Grill Pit — flat-pack camp unit: vented tray on crossed plate
// legs, grill bars across the top. Fire pit by night, grill by day.
function buildPortable(opacity: number) {
  const group = new THREE.Group();
  const mat = makeSteelMaterial(opacity);

  // Tray floor.
  const floor = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.06, 1.0), mat);
  group.add(floor);

  // Long walls with vent slots.
  const makeLongWall = () => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.15, 0.22);
    shape.lineTo(1.15, 0.22);
    shape.lineTo(1.15, -0.22);
    shape.lineTo(-1.15, -0.22);
    shape.closePath();
    for (const x of [-0.85, -0.35, 0.35, 0.85]) {
      addRotRectHole(shape, x, 0, 0.32, 0.09);
    }
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.05, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008,
      bevelSegments: 2, curveSegments: 4,
    });
    geo.center();
    return new THREE.Mesh(geo, mat);
  };
  for (const z of [-0.475, 0.475]) {
    const wall = makeLongWall();
    wall.position.set(0, 0.25, z);
    group.add(wall);
  }

  // End walls.
  for (const x of [-1.125, 1.125]) {
    const end = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 0.96), mat);
    end.position.set(x, 0.25, 0);
    group.add(end);
  }

  // Grill bars.
  for (let i = 0; i <= 8; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.03, 0.94), mat);
    bar.position.set(-1 + i * 0.25, 0.49, 0);
    group.add(bar);
  }

  // Crossed flat-pack legs (front + back pair).
  for (const z of [-0.42, 0.42]) {
    const legA = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.35, 0.05), mat);
    legA.position.set(0.16, -0.55, z);
    legA.rotation.z = -0.61;
    group.add(legA);
    const legB = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.35, 0.05), mat);
    legB.position.set(-0.16, -0.55, z);
    legB.rotation.z = 0.61;
    group.add(legB);
  }

  addEmberCore(group, opacity, new THREE.BoxGeometry(2.0, 0.06, 0.8), 0.08, 0.35, 1.8);

  group.position.y = 0.28;
  group.scale.setScalar(0.95);
  return finalize(group);
}

export const BUILDERS: Record<string, (opacity: number) => THREE.Object3D> = {
  royalflush: buildRoyalFlush,
  hexagon: buildHexagon,
  portable: buildPortable,
};

export function disposeObject(obj: THREE.Object3D) {
  obj.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) {
      if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
      else mesh.material.dispose();
    }
  });
}
