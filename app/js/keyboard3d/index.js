// WebGL skill keyboard (FR-06, AC-21, AC-24, AC-25). Loaded lazily by
// skill-keyboard.js only when WebGL is available. The HTML keyboard stays the
// source of truth: this module only draws the keys and reports picks.
//
// Rendering runs only while the canvas is in the viewport and the tab is
// visible, and only while something moves (NFR-01). Motion tiers:
//   full   – soft shadow map, pixel ratio ≤ 2, parallax, idle RGB drift
//   lite   – no shadow map, pixel ratio ≤ 1.5, ~30 fps, render on demand
//   static – still frame; state changes are drawn instantly (NFR-02)

import {
  ACESFilmicToneMapping, AdditiveBlending, CanvasTexture, Color, DirectionalLight, DoubleSide,
  Group, HemisphereLight, InstancedBufferAttribute, InstancedMesh, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator,
  Raycaster, RepeatWrapping, Scene, ShadowMaterial, SRGBColorSpace, Vector2, Vector3,
  WebGLRenderer, BoxGeometry,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildLayout, clusterCentre, ROW_PROFILE, ROW_UNITS } from './layout.js';
import { caseGeometry, keycapGeometry, plateGeometry } from './geometry.js';
import { atlasOffset, buildAtlas, ATLAS_COLUMNS, ATLAS_ROWS } from './icons.js';

const PLATE_TOP = 0.36;
const CAP_BASE = PLATE_TOP + 0.2;
const TRAVEL = 0.2; // keypress travel (u), about 4 mm
const HOVER_LIFT = 0.035;
const FPS_LITE = 30;
const FPS_FULL = 60;
const DEG = Math.PI / 180;
const BASE_VIEW = { yaw: -11 * DEG, pitch: 52 * DEG };
const DRAG_LIMITS = { yaw: 38 * DEG, pitchMin: 24 * DEG, pitchMax: 68 * DEG };
const RETURN_AFTER_MS = 2600;
const SPRING_STEP = 1 / 240;

const COLORS = {
  alpha: '#24252f',
  mod: '#302c45',
  esc: '#a78bfa',
  enter: '#5fd6e6',
  space: '#24252f',
  skill: '#eeedf5',
  case: '#1b1c26',
  plate: '#0a0b10',
  switch: '#2a2440',
  glow: '#22d3ee',
};

function radialTexture(stops, size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([at, color]) => g.addColorStop(at, color));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new CanvasTexture(canvas);
}

function underglowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 8;
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 0);
  ['#7c3aed', '#4f46e5', '#22d3ee', '#a855f7', '#7c3aed'].forEach((c, i, a) => g.addColorStop(i / (a.length - 1), c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 8);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  return texture;
}

// Adds per-instance atlas offset and highlight to a standard material.
function patchSkillMaterial(material, withAtlas, strength) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGlow = { value: new Color(COLORS.glow) };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aAtlas;\nattribute float aState;\nvarying float vState;')
      .replace('#include <uv_vertex>', `#include <uv_vertex>
#ifdef USE_MAP
  vMapUv = vMapUv * vec2(${(1 / ATLAS_COLUMNS).toFixed(4)}, ${(1 / ATLAS_ROWS).toFixed(4)}) + aAtlas;
#endif
  vState = aState;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uGlow;\nvarying float vState;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n  totalEmissiveRadiance += uGlow * vState * ${strength.toFixed(2)};`);
  };
  material.customProgramCacheKey = () => (withAtlas ? 'skill-top' : 'skill-side');
}

/**
 * @param {HTMLElement} container element that receives the canvas
 * @param {object} options
 * @param {{id: string, group: string}[]} options.skills in HTML order
 * @param {() => string} options.getTier current motion tier
 * @param {(id: string) => void} options.onPick called when a 3D key is clicked or tapped
 * @param {(reason: string) => void} options.onFail called when WebGL is lost
 */
export async function createKeyboard3D(container, { skills, getTier, onPick, onFail }) {
  let tier = getTier();
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'default' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = tier === 'full';
  renderer.shadowMap.type = PCFShadowMap; // soft edges via shadow.radius
  renderer.info.autoReset = true;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'kb3d__canvas';

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.32;
  pmrem.dispose();

  const camera = new PerspectiveCamera(30, 16 / 10, 0.5, 80);

  // ---------- Lights ----------
  scene.add(new HemisphereLight('#c7d2fe', '#1e1b4b', 0.55));
  const key = new DirectionalLight('#ffffff', 2.4);
  key.position.set(-6, 12, 7);
  key.castShadow = renderer.shadowMap.enabled;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -9;
  key.shadow.camera.right = 9;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 30;
  key.shadow.radius = 4;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key);
  const rim = new DirectionalLight('#a78bfa', 1.3);
  rim.position.set(7, 5, -9);
  scene.add(rim);

  // ---------- Board ----------
  const board = new Group();
  board.rotation.x = 0.06; // typing angle: the back edge is higher
  scene.add(board);

  const layout = buildLayout(skills.map((s) => s.id));
  const innerW = ROW_UNITS + 0.24;
  const innerD = 5 + 0.24;
  const caseMesh = new Mesh(
    caseGeometry({ outerW: innerW + 1.05, outerD: innerD + 1.05, innerW, innerD, height: 0.6 }),
    new MeshStandardMaterial({ color: COLORS.case, metalness: 0.55, roughness: 0.36 }),
  );
  caseMesh.castShadow = true;
  caseMesh.receiveShadow = true;
  const plate = new Mesh(
    plateGeometry({ innerW, innerD, thickness: 0.05 }),
    new MeshStandardMaterial({ color: COLORS.plate, metalness: 0.2, roughness: 0.85 }),
  );
  plate.position.y = PLATE_TOP - 0.05;
  plate.receiveShadow = true;
  board.add(caseMesh, plate);

  // RGB underglow between the keys.
  const glowTexture = underglowTexture();
  const underglow = new Mesh(
    new PlaneGeometry(innerW - 0.1, innerD - 0.1).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({ map: glowTexture, transparent: true, opacity: 0.75, blending: AdditiveBlending, depthWrite: false, toneMapped: false }),
  );
  underglow.position.y = PLATE_TOP + 0.006;
  board.add(underglow);

  // Switch housings (one instanced draw call).
  const housings = new InstancedMesh(
    new BoxGeometry(0.66, 0.2, 0.66),
    new MeshStandardMaterial({ color: COLORS.switch, roughness: 0.45, metalness: 0.1 }),
    layout.length,
  );
  const tmp = new Object3D();
  layout.forEach((k, i) => {
    tmp.position.set(k.x, PLATE_TOP + 0.1, k.z);
    tmp.updateMatrix();
    housings.setMatrixAt(i, tmp.matrix);
  });
  board.add(housings);

  // Keycaps: one InstancedMesh per (row profile, width) for blank caps, one per
  // row for skill caps (two material groups: skirt and printed top).
  const capMaterial = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.62, metalness: 0 });
  const atlas = await buildAtlas(skills);
  atlas.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const skillSide = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.6, metalness: 0 });
  const skillTop = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.5, metalness: 0, map: atlas });
  patchSkillMaterial(skillSide, false, 1.1);
  patchSkillMaterial(skillTop, true, 0.22);

  const groups = new Map();
  layout.forEach((k) => {
    const id = k.kind === 'skill' ? `skill:${k.row}` : `${k.row}:${k.width}`;
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(k);
  });

  const skillMeshes = [];
  const skillState = skills.map(() => ({ mesh: null, index: 0, x: 0, z: 0, y: 0, v: 0, target: 0, glow: 0, glowTarget: 0, pressUntil: 0 }));
  const color = new Color();
  groups.forEach((keys, id) => {
    const isSkill = id.startsWith('skill');
    const geometry = keycapGeometry(keys[0].width, ROW_PROFILE[keys[0].row]);
    const mesh = new InstancedMesh(geometry, isSkill ? [skillSide, skillTop] : capMaterial, keys.length);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (isSkill) {
      const atlasAttr = new Float32Array(keys.length * 2);
      const stateAttr = new Float32Array(keys.length);
      keys.forEach((k, i) => {
        const [u, v] = atlasOffset(k.skillIndex);
        atlasAttr[i * 2] = u;
        atlasAttr[i * 2 + 1] = v;
        Object.assign(skillState[k.skillIndex], { mesh, index: i, x: k.x, z: k.z });
      });
      geometry.setAttribute('aAtlas', new InstancedBufferAttribute(atlasAttr, 2));
      geometry.setAttribute('aState', new InstancedBufferAttribute(stateAttr, 1));
      mesh.userData.skillIndices = keys.map((k) => k.skillIndex);
      skillMeshes.push(mesh);
    }
    keys.forEach((k, i) => {
      tmp.position.set(k.x, CAP_BASE, k.z);
      tmp.updateMatrix();
      mesh.setMatrixAt(i, tmp.matrix);
      mesh.setColorAt(i, color.set(COLORS[k.kind] || COLORS.alpha));
    });
    board.add(mesh);
  });

  // Soft halo under the selected key.
  const halo = new Mesh(
    new PlaneGeometry(2.1, 2.1).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({
      map: radialTexture([[0, 'rgba(34,211,238,1)'], [0.4, 'rgba(34,211,238,0.6)'], [1, 'rgba(34,211,238,0)']]),
      transparent: true, blending: AdditiveBlending, depthWrite: false, toneMapped: false,
    }),
  );
  halo.position.y = PLATE_TOP + 0.012;
  halo.visible = false;
  board.add(halo);

  // Contact shadow (all tiers) and a real shadow catcher (full tier).
  const contact = new Mesh(
    new PlaneGeometry(innerW + 4, innerD + 3.2).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({
      map: radialTexture([[0, 'rgba(0,0,0,0.75)'], [0.55, 'rgba(0,0,0,0.35)'], [1, 'rgba(0,0,0,0)']]),
      transparent: true, depthWrite: false, side: DoubleSide,
    }),
  );
  contact.position.y = -0.01;
  board.add(contact);
  if (renderer.shadowMap.enabled) {
    const catcher = new Mesh(new PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new ShadowMaterial({ opacity: 0.32 }));
    catcher.position.y = 0;
    catcher.receiveShadow = true;
    board.add(catcher);
  }

  // ---------- Camera framing ----------
  const cluster = clusterCentre(layout);
  const view = { yaw: BASE_VIEW.yaw, pitch: BASE_VIEW.pitch, dragYaw: 0, dragPitch: 0, parX: 0, parY: 0 };
  const current = { yaw: BASE_VIEW.yaw, pitch: BASE_VIEW.pitch, tx: 0, tz: 0, fit: 15 };
  const goal = { tx: 0, tz: 0, fit: 15 };

  // MU-01 usability fix. Same breakpoint as .kb3d__stage in styles.css.
  const MOBILE_BREAKPOINT = 769;
  const MOBILE_TARGET = { x: 0.2, z: 0.35 }; // same board-centred target as the wide ("whole board") view
  const MOBILE_Y_MIN = 0;
  const MOBILE_Y_MAX = 1.15; // case + tallest keycap + hover lift, with headroom
  const MOBILE_MARGIN = 1.06; // small breathing room so keycap edges never touch the canvas edge

  // Finds the camera distance that keeps every corner of the full keyboard's
  // bounding box inside the frustum at the resting view angle, for the
  // container's actual aspect ratio. The previous mobile framing only solved
  // for the board's on-screen *width*, never its height, which is what let
  // the keyboard clip at the top/bottom on the narrower, more square-ish
  // mobile stage (reported as MU-01).
  function mobileFitDistance(aspect) {
    const halfFovV = (camera.fov * DEG) / 2;
    const tanV = Math.tan(halfFovV);
    const tanH = tanV * aspect;
    const forward = new Vector3(
      -Math.sin(BASE_VIEW.yaw) * Math.cos(BASE_VIEW.pitch),
      -Math.sin(BASE_VIEW.pitch),
      -Math.cos(BASE_VIEW.yaw) * Math.cos(BASE_VIEW.pitch),
    );
    const right = new Vector3().crossVectors(forward, new Vector3(0, 1, 0)).normalize();
    const up = new Vector3().crossVectors(right, forward).normalize();
    const halfW = (innerW + 1.05) / 2;
    const halfD = (innerD + 1.05) / 2;
    let dist = 0;
    [-1, 1].forEach((sx) => [MOBILE_Y_MIN, MOBILE_Y_MAX].forEach((y) => [-1, 1].forEach((sz) => {
      const p = new Vector3(sx * halfW - MOBILE_TARGET.x, y - 0.35, sz * halfD - MOBILE_TARGET.z);
      const localX = p.dot(right);
      const localY = p.dot(up);
      const localZ = p.dot(forward);
      dist = Math.max(dist, Math.abs(localX) / tanH - localZ, Math.abs(localY) / tanV - localZ);
    })));
    return dist * MOBILE_MARGIN;
  }

  function frameFor(width, aspect) {
    if (width < MOBILE_BREAKPOINT) {
      // Show the entire keyboard, never just the skill cluster, so nothing
      // is cropped on first view; placeCamera()'s own distance formula is
      // unchanged, so this only feeds it a `fit` that keeps both the width
      // and the height of the full board inside the frame.
      goal.tx = MOBILE_TARGET.x;
      goal.tz = MOBILE_TARGET.z;
      const dist = mobileFitDistance(aspect);
      const halfFovV = (camera.fov * DEG) / 2;
      goal.fit = Math.max(7.2, ((dist - 1.5) / 1.02) * 2 * Math.tan(halfFovV) * aspect);
      return;
    }
    // Wide screens show the whole board; unchanged from before.
    const t = Math.max(0, Math.min(1, (width - 360) / (900 - 360)));
    goal.fit = 7.2 + (17.2 - 7.2) * t;
    goal.tx = cluster.x * (1 - t) + 0.2 * t;
    goal.tz = cluster.z * (1 - t) * 0.5 + 0.35;
  }

  function placeCamera() {
    const halfFov = (camera.fov * DEG) / 2;
    const dist = (current.fit / 2) / (Math.tan(halfFov) * camera.aspect) * 1.02 + 1.5;
    const target = new Vector3(current.tx, 0.35, current.tz);
    camera.position.set(
      target.x + dist * Math.sin(current.yaw) * Math.cos(current.pitch),
      target.y + dist * Math.sin(current.pitch),
      target.z + dist * Math.cos(current.yaw) * Math.cos(current.pitch),
    );
    camera.lookAt(target);
  }

  // ---------- State ----------
  let selectedIndex = -1;
  let hoverIndex = -1;
  let dirty = true;
  let rafId = 0;
  let inView = false;
  let lastFrame = 0;
  let lastInteraction = 0;
  let destroyed = false;
  const stats = { frames: 0, calls: 0, triangles: 0, tier };

  const animated = () => tier !== 'static';

  function writeKey(i) {
    const s = skillState[i];
    if (!s.mesh) return;
    tmp.position.set(s.x, CAP_BASE + s.y, s.z);
    tmp.updateMatrix();
    s.mesh.setMatrixAt(s.index, tmp.matrix);
    s.mesh.instanceMatrix.needsUpdate = true;
    const attr = s.mesh.geometry.getAttribute('aState');
    attr.setX(s.index, s.glow);
    attr.needsUpdate = true;
  }

  function refreshTargets(now) {
    skillState.forEach((s, i) => {
      const pressing = now < s.pressUntil;
      s.target = pressing ? -TRAVEL : (i === hoverIndex ? HOVER_LIFT : 0);
      s.glowTarget = i === selectedIndex ? 1 : (i === hoverIndex ? 0.35 : 0);
    });
  }

  function stepKeys(dt, now) {
    refreshTargets(now);
    let moving = false;
    skillState.forEach((s, i) => {
      if (!animated()) {
        s.y = s.target === -TRAVEL ? 0 : s.target;
        s.v = 0;
        s.glow = s.glowTarget;
        writeKey(i);
        return;
      }
      // Spring–damper: fast press, slightly bouncy release.
      const stiffness = s.target < s.y ? 1400 : 520;
      const damping = s.target < s.y ? 55 : 20;
      // Fixed sub-steps keep the spring stable on slow frames (explicit
      // integration with a large dt would explode).
      const steps = Math.min(24, Math.ceil(dt / SPRING_STEP));
      const h = dt / steps;
      for (let n = 0; n < steps; n += 1) {
        const a = stiffness * (s.target - s.y) - damping * s.v;
        s.v += a * h;
        s.y += s.v * h;
      }
      if (!Number.isFinite(s.y) || !Number.isFinite(s.v)) { s.y = s.target; s.v = 0; }
      s.glow += (s.glowTarget - s.glow) * Math.min(1, dt * 10);
      const settled = Math.abs(s.target - s.y) < 0.0005 && Math.abs(s.v) < 0.005 && Math.abs(s.glowTarget - s.glow) < 0.005;
      if (settled) { s.y = s.target; s.v = 0; s.glow = s.glowTarget; } else moving = true;
      if (now < s.pressUntil) moving = true;
      writeKey(i);
    });
    return moving;
  }

  function stepCamera(dt, now) {
    if (tier === 'static') {
      Object.assign(current, { yaw: BASE_VIEW.yaw, pitch: BASE_VIEW.pitch, tx: goal.tx, tz: goal.tz, fit: goal.fit });
      return false;
    }
    if (now - lastInteraction > RETURN_AFTER_MS && !drag.active) {
      view.dragYaw *= Math.exp(-dt * 2.2);
      view.dragPitch *= Math.exp(-dt * 2.2);
      if (Math.abs(view.dragYaw) < 1e-4) view.dragYaw = 0;
      if (Math.abs(view.dragPitch) < 1e-4) view.dragPitch = 0;
    }
    const breathe = tier === 'full' ? Math.sin(now / 2600) * 1.2 * DEG : 0;
    const tYaw = Math.max(-DRAG_LIMITS.yaw, Math.min(DRAG_LIMITS.yaw, BASE_VIEW.yaw + view.dragYaw + view.parX * 3.5 * DEG + breathe));
    const tPitch = Math.max(DRAG_LIMITS.pitchMin, Math.min(DRAG_LIMITS.pitchMax, BASE_VIEW.pitch + view.dragPitch + view.parY * 2 * DEG));
    const k = 1 - Math.exp(-dt * 6);
    const before = current.yaw + current.pitch + current.tx + current.fit;
    current.yaw += (tYaw - current.yaw) * k;
    current.pitch += (tPitch - current.pitch) * k;
    current.tx += (goal.tx - current.tx) * k;
    current.tz += (goal.tz - current.tz) * k;
    current.fit += (goal.fit - current.fit) * k;
    const changed = Math.abs(current.yaw + current.pitch + current.tx + current.fit - before) > 1e-5;
    return changed || view.dragYaw !== 0 || view.dragPitch !== 0 || tier === 'full';
  }

  function updateHalo() {
    const s = skillState[selectedIndex];
    halo.visible = Boolean(s && s.mesh);
    if (halo.visible) halo.position.set(s.x, PLATE_TOP + 0.012, s.z);
  }

  function frame(now) {
    rafId = 0;
    if (destroyed || !inView || document.hidden) return;
    const minGap = 1000 / (tier === 'full' ? FPS_FULL : FPS_LITE) - 2;
    if (lastFrame && now - lastFrame < minGap) { rafId = requestAnimationFrame(frame); return; }
    const dt = Math.min(0.05, lastFrame ? (now - lastFrame) / 1000 : 1 / 60);
    lastFrame = now;

    const keysMoving = stepKeys(dt, now);
    const cameraMoving = stepCamera(dt, now);
    if (tier === 'full') {
      glowTexture.offset.x = (now / 22000) % 1;
      halo.material.opacity = 0.85 + 0.15 * Math.sin(now / 900);
    }
    updateHalo();
    placeCamera();
    renderer.render(scene, camera);
    stats.frames += 1;
    stats.calls = renderer.info.render.calls;
    stats.triangles = renderer.info.render.triangles;
    dirty = false;
    if (keysMoving || cameraMoving) schedule();
    else lastFrame = 0;
  }

  function schedule() {
    if (destroyed || rafId || !inView || document.hidden) return;
    rafId = requestAnimationFrame(frame);
  }

  function invalidate() {
    dirty = true;
    schedule();
  }

  // ---------- Size ----------
  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    const maxRatio = tier === 'full' ? 2 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxRatio));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    frameFor(width, camera.aspect);
    if (tier === 'static' || !lastFrame) Object.assign(current, { tx: goal.tx, tz: goal.tz, fit: goal.fit });
    invalidate();
  }
  const resizeObserver = new ResizeObserver(resize);

  // ---------- Input ----------
  const raycaster = new Raycaster();
  const pointer = new Vector2();
  const drag = { active: false, moved: false, x: 0, y: 0, startX: 0, startY: 0, id: -1, time: 0 };

  const TOUCH_PICK_RADIUS = 26; // px; generous fingertip tolerance — mouse picking is unaffected

  // Shared by the diagnostics API and the touch fallback below.
  function projectSkillPoint(index) {
    const s = skillState[index];
    if (!s || !s.mesh) return null;
    const p = new Vector3(s.x, CAP_BASE + ROW_PROFILE[1].height, s.z).applyMatrix4(board.matrixWorld).project(camera);
    const rect = canvas.getBoundingClientRect();
    return { x: rect.left + ((p.x + 1) / 2) * rect.width, y: rect.top + ((1 - p.y) / 2) * rect.height };
  }

  function pick(clientX, clientY, { touch = false } = {}) {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(skillMeshes, false)[0];
    if (hit) return hit.object.userData.skillIndices[hit.instanceId];
    if (!touch) return -1;
    // MU-01 usability fix: a fingertip is wider than a mouse pointer and the
    // keycaps are small on a phone screen, so an exact raycast miss near a
    // key should still select it. Picks the nearest skill key's on-screen
    // centre within a comfortable tap radius; desktop mouse picking (above)
    // is unchanged.
    let best = -1;
    let bestDist = TOUCH_PICK_RADIUS;
    skillState.forEach((s, i) => {
      const p = projectSkillPoint(i);
      if (!p) return;
      const d = Math.hypot(p.x - clientX, p.y - clientY);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    return best;
  }

  function setHoverIndex(index) {
    canvas.style.cursor = index >= 0 ? 'pointer' : '';
    if (index === hoverIndex) return;
    hoverIndex = index;
    invalidate();
  }

  const onPointerMove = (event) => {
    if (drag.active && event.pointerId === drag.id) {
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 6) drag.moved = true;
      if (drag.moved && tier !== 'static') {
        view.dragYaw = Math.max(-DRAG_LIMITS.yaw - BASE_VIEW.yaw, Math.min(DRAG_LIMITS.yaw - BASE_VIEW.yaw, view.dragYaw - dx * 0.006));
        view.dragPitch = Math.max(DRAG_LIMITS.pitchMin - BASE_VIEW.pitch, Math.min(DRAG_LIMITS.pitchMax - BASE_VIEW.pitch, view.dragPitch + dy * 0.004));
        lastInteraction = performance.now();
        invalidate();
      }
      drag.x = event.clientX;
      drag.y = event.clientY;
      return;
    }
    if (event.pointerType === 'mouse') {
      setHoverIndex(pick(event.clientX, event.clientY));
      if (tier === 'full') {
        const rect = canvas.getBoundingClientRect();
        view.parX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        view.parY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        invalidate();
      }
    }
  };
  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    Object.assign(drag, { active: true, moved: false, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY, id: event.pointerId, time: performance.now() });
    if (event.pointerType === 'mouse') canvas.setPointerCapture(event.pointerId);
  };
  const onPointerUp = (event) => {
    if (!drag.active || event.pointerId !== drag.id) return;
    drag.active = false;
    if (!drag.moved) {
      const index = pick(event.clientX, event.clientY, { touch: event.pointerType === 'touch' });
      if (index >= 0) onPick(skills[index].id);
    }
    lastInteraction = performance.now();
    invalidate();
  };
  const onPointerCancel = () => { drag.active = false; };
  const onPointerLeave = () => {
    view.parX = 0;
    view.parY = 0;
    setHoverIndex(-1);
    invalidate();
  };
  const onContextLost = (event) => {
    event.preventDefault();
    onFail('webglcontextlost');
  };

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerCancel);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('webglcontextlost', onContextLost);

  const intersection = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) invalidate();
  });
  const onVisibility = () => { if (!document.hidden) invalidate(); };
  document.addEventListener('visibilitychange', onVisibility);

  container.appendChild(canvas);
  resizeObserver.observe(container);
  intersection.observe(container);

  // Diagnostics for automated checks (frame counter, draw calls, projection).
  canvas.kb3d = {
    stats,
    pickAt: (x, y) => { const i = pick(x, y); return i >= 0 ? skills[i].id : null; },
    project(id) {
      const index = skills.findIndex((k) => k.id === id);
      return index >= 0 ? projectSkillPoint(index) : null;
    },
  };

  return {
    canvas,
    /** Highlight a skill; `press` plays the keypress animation. */
    setSelected(id, { press = false } = {}) {
      selectedIndex = skills.findIndex((k) => k.id === id);
      if (press && selectedIndex >= 0 && animated()) skillState[selectedIndex].pressUntil = performance.now() + 110;
      invalidate();
    },
    setHover(id) {
      const index = id ? skills.findIndex((k) => k.id === id) : -1;
      hoverIndex = index;
      invalidate();
    },
    setTier(next) {
      tier = next;
      stats.tier = next;
      resize();
    },
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      renderer.dispose();
      canvas.remove();
    },
  };
}
