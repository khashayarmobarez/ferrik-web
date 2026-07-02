// Ferrik — Three.js builders for the homepage hero objects. Ported from
// ferrik-3d.jsx. Each returns a THREE.Object3D ready to add to the scene; all
// share one brushed-steel material so they read as one product family.

import * as THREE from "three";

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

// Geometric angular eagle on a stock football shield — symmetric stars in the
// chief, eagle displayed. Generic heraldry, not any specific club's mark.
function buildBirdCrest(opacity: number) {
  const group = new THREE.Group();
  const mat = makeSteelMaterial(opacity);

  // === Outer shield silhouette ===
  const outer = new THREE.Shape();
  outer.moveTo(-1.05, 1.20);
  outer.lineTo( 1.05, 1.20);
  outer.lineTo( 1.05, 0.30);
  outer.bezierCurveTo(1.05, -0.50,  0.80, -0.95,  0.00, -1.30);
  outer.bezierCurveTo(-0.80, -0.95, -1.05, -0.50, -1.05, 0.30);
  outer.lineTo(-1.05, 1.20);

  const outerGeo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.18, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025,
    bevelSegments: 3, curveSegments: 24,
  });
  outerGeo.center();
  group.add(new THREE.Mesh(outerGeo, mat));

  // === Inner raised face with stars cut as voids ===
  const s = 0.84;
  const inner = new THREE.Shape();
  inner.moveTo(-1.05 * s, 1.20 * s);
  inner.lineTo( 1.05 * s, 1.20 * s);
  inner.lineTo( 1.05 * s, 0.30 * s);
  inner.bezierCurveTo(1.05 * s, -0.50 * s,  0.80 * s, -0.95 * s,  0.00, -1.30 * s);
  inner.bezierCurveTo(-0.80 * s, -0.95 * s, -1.05 * s, -0.50 * s, -1.05 * s, 0.30 * s);
  inner.lineTo(-1.05 * s, 1.20 * s);

  const addStar = (cx: number, cy: number, r: number) => {
    const star = new THREE.Path();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 === 0 ? r : r * 0.45;
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr;
      if (i === 0) star.moveTo(x, y);
      else star.lineTo(x, y);
    }
    star.closePath();
    inner.holes.push(star);
  };
  addStar(-0.44, 0.78, 0.11);
  addStar( 0.00, 0.88, 0.12);
  addStar( 0.44, 0.78, 0.11);

  const innerGeo = new THREE.ExtrudeGeometry(inner, {
    depth: 0.06, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008,
    bevelSegments: 2, curveSegments: 20,
  });
  innerGeo.center();
  const innerMesh = new THREE.Mesh(innerGeo, mat);
  innerMesh.position.z = 0.12;
  group.add(innerMesh);

  // === Angular eagle — one extruded silhouette, facing left ===
  const bird = new THREE.Shape();
  bird.moveTo(-0.88, 0.10);     // beak tip
  bird.lineTo(-0.60, 0.22);     // top of beak / forehead
  bird.lineTo(-0.38, 0.18);     // brow notch
  bird.lineTo(-0.18, 0.30);     // shoulder
  bird.lineTo(-0.04, 0.55);     // wing root rising
  bird.lineTo(-0.20, 0.62);     // inner notch
  bird.lineTo( 0.02, 0.96);     // first wing tip
  bird.lineTo( 0.18, 0.52);     // valley
  bird.lineTo( 0.30, 0.74);     // second wing tip
  bird.lineTo( 0.40, 0.46);     // valley
  bird.lineTo( 0.58, 0.66);     // third wing tip
  bird.lineTo( 0.60, 0.36);     // valley
  bird.lineTo( 0.92, 0.40);     // fourth wing tip
  bird.lineTo( 0.74, 0.18);     // inner edge
  bird.lineTo( 0.46, 0.20);     // step in
  bird.lineTo( 0.34, 0.04);     // body upper-right
  bird.lineTo( 0.78, -0.10);    // tail-feather tip
  bird.lineTo( 0.36, -0.14);    // tail valley
  bird.lineTo( 0.62, -0.42);    // second tail tip
  bird.lineTo( 0.26, -0.28);    // valley
  bird.lineTo( 0.42, -0.62);    // third talon tip
  bird.lineTo( 0.14, -0.42);    // talon valley
  bird.lineTo( 0.10, -0.70);    // fourth talon tip
  bird.lineTo(-0.10, -0.40);    // back toward body
  bird.lineTo(-0.18, -0.18);    // body underside
  bird.lineTo(-0.46, -0.08);    // jaw
  bird.lineTo(-0.70, 0.00);     // bottom of beak
  bird.closePath();

  const eye = new THREE.Path();
  eye.moveTo(-0.46, 0.18);
  eye.lineTo(-0.38, 0.10);
  eye.lineTo(-0.50, 0.08);
  eye.closePath();
  bird.holes.push(eye);

  const birdGeo = new THREE.ExtrudeGeometry(bird, {
    depth: 0.07, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012,
    bevelSegments: 2, curveSegments: 4,
  });
  birdGeo.center();
  const birdMesh = new THREE.Mesh(birdGeo, mat);
  birdMesh.scale.setScalar(0.70);
  birdMesh.position.set(0, -0.08, 0.17);
  group.add(birdMesh);

  group.scale.setScalar(0.95);
  return group;
}

// Heraldic shield — chevron-and-star device. Not any real club's mark.
function buildShield(opacity: number) {
  const group = new THREE.Group();
  const mat = makeSteelMaterial(opacity);

  const shape = new THREE.Shape();
  shape.moveTo(-1.05, 1.05);
  shape.lineTo( 1.05, 1.05);
  shape.lineTo( 1.05, 0.1);
  shape.bezierCurveTo(1.05, -0.7,  0.7, -1.05,  0.0, -1.25);
  shape.bezierCurveTo(-0.7, -1.05, -1.05, -0.7, -1.05, 0.1);
  shape.lineTo(-1.05, 1.05);

  const chevron = new THREE.Path();
  chevron.moveTo(-0.75, 0.20);
  chevron.lineTo( 0.00, -0.30);
  chevron.lineTo( 0.75, 0.20);
  chevron.lineTo( 0.55, 0.30);
  chevron.lineTo( 0.00, -0.08);
  chevron.lineTo(-0.55, 0.30);
  chevron.closePath();
  shape.holes.push(chevron);

  const starHole = new THREE.Path();
  const sr = 0.22, sx = 0, sy = 0.65;
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? sr : sr * 0.42;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const x = sx + Math.cos(a) * r;
    const y = sy + Math.sin(a) * r;
    if (i === 0) starHole.moveTo(x, y);
    else starHole.lineTo(x, y);
  }
  starHole.closePath();
  shape.holes.push(starHole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.20, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025,
    bevelSegments: 3, curveSegments: 24,
  });
  geo.center();
  group.add(new THREE.Mesh(geo, mat));

  group.scale.setScalar(1.05);
  return group;
}

// Fan scarf — flat banner with engraved stripes and end tassels.
function buildScarf(opacity: number) {
  const group = new THREE.Group();
  const mat = makeSteelMaterial(opacity);
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x222222, metalness: 0.55, roughness: 0.65, transparent: true, opacity,
  });

  const w = 2.8, h = 0.95;
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, -h / 2);
  shape.lineTo( w / 2, -h / 2);
  shape.lineTo( w / 2,  h / 2);
  shape.lineTo(-w / 2,  h / 2);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.10, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2,
  });
  geo.center();
  group.add(new THREE.Mesh(geo, mat));

  for (const y of [-0.28, 0, 0.28]) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, 0.10, 0.015), darkMat);
    stripe.position.set(0, y, 0.058);
    group.add(stripe);
  }

  for (let i = -3; i <= 3; i++) {
    const tasselGeo = new THREE.BoxGeometry(0.06, 0.18, 0.06);
    const tL = new THREE.Mesh(tasselGeo, mat);
    tL.position.set(-w / 2 - 0.08, i * 0.12, 0);
    group.add(tL);
    const tR = new THREE.Mesh(tasselGeo, mat);
    tR.position.set(w / 2 + 0.08, i * 0.12, 0);
    group.add(tR);
  }

  group.rotation.z = -0.08;
  group.scale.setScalar(0.95);
  return group;
}

// Club crest — flat brushed disc with a small extruded star on the face.
function buildCrest(opacity: number) {
  const group = new THREE.Group();
  const mat = makeSteelMaterial(opacity);
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x222222, metalness: 0.6, roughness: 0.6, transparent: true, opacity,
  });

  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.18, 96), mat);
  disc.rotation.x = Math.PI / 2;
  group.add(disc);

  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.04, 12, 96), darkMat);
  innerRing.position.z = 0.09;
  group.add(innerRing);

  const starShape = new THREE.Shape();
  const points = 8;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? 0.75 : 0.32;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) starShape.moveTo(x, y);
    else starShape.lineTo(x, y);
  }
  starShape.closePath();
  const starGeo = new THREE.ExtrudeGeometry(starShape, {
    depth: 0.08, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2,
  });
  const star = new THREE.Mesh(starGeo, mat);
  star.position.z = 0.09;
  group.add(star);

  return group;
}

// L-bracket with a triangular brace, like a heavy-duty shelf bracket.
function buildBracket(opacity: number) {
  const group = new THREE.Group();
  const mat = makeSteelMaterial(opacity);

  const lShape = new THREE.Shape();
  lShape.moveTo(-1.0, 1.0);
  lShape.lineTo(-0.7, 1.0);
  lShape.lineTo(-0.7, -0.7);
  lShape.lineTo(1.0, -0.7);
  lShape.lineTo(1.0, -1.0);
  lShape.lineTo(-1.0, -1.0);
  lShape.lineTo(-1.0, 1.0);

  for (const [cx, cy] of [[-0.85, 0.6], [-0.85, 0.15], [0.6, -0.85], [0.15, -0.85]]) {
    const hole = new THREE.Path();
    hole.absellipse(cx, cy, 0.08, 0.08, 0, Math.PI * 2, false, 0);
    lShape.holes.push(hole);
  }

  const lGeo = new THREE.ExtrudeGeometry(lShape, {
    depth: 0.16, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02,
    bevelSegments: 2, curveSegments: 16,
  });
  group.add(new THREE.Mesh(lGeo, mat));

  const triShape = new THREE.Shape();
  triShape.moveTo(-0.65, 0.95);
  triShape.lineTo(0.95, -0.65);
  triShape.lineTo(-0.65, -0.65);
  triShape.closePath();
  const triGeo = new THREE.ExtrudeGeometry(triShape, {
    depth: 0.08, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2,
  });
  const triMesh = new THREE.Mesh(triGeo, mat);
  triMesh.position.z = 0.04;
  group.add(triMesh);

  group.scale.setScalar(1.05);
  return group;
}

// Mashrabiya panel — square plate with a 4×4 lattice of cross-shaped voids,
// backlit so the holes glow amber.
function buildMashrabiya(opacity: number) {
  const group = new THREE.Group();
  const mat = makeSteelMaterial(opacity);

  const w = 2.4, h = 2.4;
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, -h / 2);
  shape.lineTo( w / 2, -h / 2);
  shape.lineTo( w / 2,  h / 2);
  shape.lineTo(-w / 2,  h / 2);
  shape.closePath();

  const grid = 4;
  const cell = w / grid;
  for (let i = 0; i < grid; i++) {
    for (let j = 0; j < grid; j++) {
      const cx = -w / 2 + cell * (i + 0.5);
      const cy = -h / 2 + cell * (j + 0.5);
      const armW = cell * 0.16;
      const armL = cell * 0.36;

      const hole = new THREE.Path();
      hole.moveTo(cx - armW, cy - armL);
      hole.lineTo(cx + armW, cy - armL);
      hole.lineTo(cx + armW, cy - armW);
      hole.lineTo(cx + armL, cy - armW);
      hole.lineTo(cx + armL, cy + armW);
      hole.lineTo(cx + armW, cy + armW);
      hole.lineTo(cx + armW, cy + armL);
      hole.lineTo(cx - armW, cy + armL);
      hole.lineTo(cx - armW, cy + armW);
      hole.lineTo(cx - armL, cy + armW);
      hole.lineTo(cx - armL, cy - armW);
      hole.lineTo(cx - armW, cy - armW);
      hole.closePath();
      shape.holes.push(hole);
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.10, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012,
    bevelSegments: 2, curveSegments: 8,
  });
  geo.center();
  group.add(new THREE.Mesh(geo, mat));

  const glowGeo = new THREE.PlaneGeometry(2.0, 2.0);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xc8772d, transparent: true, opacity: opacity * 0.55,
  });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  glow.position.z = -0.4;
  group.add(glow);

  const backLight = new THREE.PointLight(0xc8772d, 2.2, 6, 1.4);
  backLight.position.set(0, 0, -1.2);
  group.add(backLight);

  group.scale.setScalar(0.95);
  return group;
}

export const BUILDERS: Record<string, (opacity: number) => THREE.Object3D> = {
  birdcrest: buildBirdCrest,
  shield: buildShield,
  scarf: buildScarf,
  crest: buildCrest,
  bracket: buildBracket,
  mashrabiya: buildMashrabiya,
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
