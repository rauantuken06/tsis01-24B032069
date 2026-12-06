// Procedural geometry: sculpted keycaps with a tapered skirt, rounded
// shoulder and a dished (concave) top, plus the case and the switch plate.
// No 3D model files are loaded.

import { BufferGeometry, ExtrudeGeometry, Float32BufferAttribute, Shape, Path } from 'three';

export const GAP = 0.055; // space between neighbouring keycaps (u)
const CORNER_SEGMENTS = 5;
const TAPER = 0.1; // straight inset of the skirt per side (u)
const SHOULDER = 0.085; // radius of the rounded top edge (u)
const DISH = 0.036; // depth of the concave top (u)
const R_BOTTOM = 0.075;
const R_TOP = 0.135;

// Rounded rectangle outline in the x–z plane, angle growing from +x to +z.
function ring(hx, hz, r) {
  const rr = Math.min(r, hx * 0.95, hz * 0.95);
  const corners = [
    [hx - rr, -hz + rr, -Math.PI / 2],
    [hx - rr, hz - rr, 0],
    [-hx + rr, hz - rr, Math.PI / 2],
    [-hx + rr, -hz + rr, Math.PI],
  ];
  const points = [];
  for (const [cx, cz, start] of corners) {
    for (let i = 0; i <= CORNER_SEGMENTS; i += 1) {
      const a = start + (i / CORNER_SEGMENTS) * (Math.PI / 2);
      points.push([cx + rr * Math.cos(a), cz + rr * Math.sin(a)]);
    }
  }
  return points;
}

/**
 * Sculpted keycap. Group 0 = skirt and shoulder, group 1 = dished top with
 * UVs (0..1 across the top, v = 0 at the front edge) for the legend texture.
 */
export function keycapGeometry(widthUnits, { height, tilt }) {
  const bw = widthUnits - GAP;
  const bd = 1 - GAP;
  const slope = Math.tan(tilt);
  const positions = [];
  const uvs = [];
  const sideIndex = [];
  const topIndex = [];

  // Side rings: straight tapered skirt, then a quarter-circle shoulder.
  const profile = [];
  [0, 0.35, 0.7, 1].forEach((t) => profile.push({ inset: TAPER * t, y: (height - SHOULDER) * t, r: R_BOTTOM + (R_TOP - R_BOTTOM) * t * 0.6 }));
  for (let i = 1; i <= 5; i += 1) {
    const a = (i / 5) * (Math.PI / 2);
    profile.push({ inset: TAPER + SHOULDER * (1 - Math.cos(a)), y: height - SHOULDER + SHOULDER * Math.sin(a), r: R_TOP });
  }

  const perRing = 4 * (CORNER_SEGMENTS + 1);
  const tiltAt = (y, z) => z * slope * (y / height);

  profile.forEach(({ inset, y, r }) => {
    ring(bw / 2 - inset, bd / 2 - inset, r).forEach(([x, z]) => {
      positions.push(x, y + tiltAt(y, z), z);
      uvs.push(0, 0);
    });
  });
  for (let k = 0; k < profile.length - 1; k += 1) {
    for (let j = 0; j < perRing; j += 1) {
      const j2 = (j + 1) % perRing;
      const l0 = k * perRing + j;
      const l1 = k * perRing + j2;
      const u0 = (k + 1) * perRing + j;
      const u1 = (k + 1) * perRing + j2;
      sideIndex.push(l0, u0, l1, l1, u0, u1);
    }
  }

  // Top cap: concentric rings shrinking to the centre, lowered into a dish.
  const top = profile[profile.length - 1];
  const thx = bw / 2 - top.inset;
  const thz = bd / 2 - top.inset;
  const edge = ring(thx, thz, top.r);
  const scales = [1, 0.8, 0.6, 0.4, 0.2];
  const topStart = positions.length / 3;
  scales.forEach((s) => {
    edge.forEach(([ex, ez]) => {
      const x = ex * s;
      const z = ez * s;
      positions.push(x, height + z * slope - DISH * (1 - s * s), z);
      uvs.push(x / (2 * thx) + 0.5, 0.5 - z / (2 * thz));
    });
  });
  const centre = positions.length / 3;
  positions.push(0, height - DISH, 0);
  uvs.push(0.5, 0.5);
  for (let k = 0; k < scales.length - 1; k += 1) {
    for (let j = 0; j < perRing; j += 1) {
      const j2 = (j + 1) % perRing;
      const o0 = topStart + k * perRing + j;
      const o1 = topStart + k * perRing + j2;
      const i0 = topStart + (k + 1) * perRing + j;
      const i1 = topStart + (k + 1) * perRing + j2;
      topIndex.push(o0, i0, o1, o1, i0, i1);
    }
  }
  const last = topStart + (scales.length - 1) * perRing;
  for (let j = 0; j < perRing; j += 1) topIndex.push(last + j, centre, last + ((j + 1) % perRing));

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex([...sideIndex, ...topIndex]);
  geometry.addGroup(0, sideIndex.length, 0);
  geometry.addGroup(sideIndex.length, topIndex.length, 1);
  geometry.computeVertexNormals();
  return geometry;
}

function roundedRectPath(target, hw, hd, r) {
  target.moveTo(-hw + r, -hd);
  target.lineTo(hw - r, -hd);
  target.quadraticCurveTo(hw, -hd, hw, -hd + r);
  target.lineTo(hw, hd - r);
  target.quadraticCurveTo(hw, hd, hw - r, hd);
  target.lineTo(-hw + r, hd);
  target.quadraticCurveTo(-hw, hd, -hw, hd - r);
  target.lineTo(-hw, -hd + r);
  target.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return target;
}

/** Case with a recessed well (top-mount style), bevelled outer and inner edges. */
export function caseGeometry({ outerW, outerD, innerW, innerD, height }) {
  const shape = roundedRectPath(new Shape(), outerW / 2, outerD / 2, 0.55);
  shape.holes.push(roundedRectPath(new Path(), innerW / 2, innerD / 2, 0.2));
  const bevel = 0.08;
  const geometry = new ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 10,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, bevel, 0);
  return geometry;
}

/** Floor of the well (the switch plate). */
export function plateGeometry({ innerW, innerD, thickness }) {
  const shape = roundedRectPath(new Shape(), innerW / 2 + 0.05, innerD / 2 + 0.05, 0.22);
  const geometry = new ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 8 });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}
