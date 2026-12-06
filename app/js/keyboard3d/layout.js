// Layout of the compact 65 %-style keyboard (5 rows, 13 units wide).
// 1 unit (u) = one key pitch. x grows to the right, z grows towards the
// viewer, y is up. The 11 skill keys sit in a cluster in rows 1–3; all other
// keys are blank keycaps.

export const ROW_UNITS = 13;

// Sculpted row profile: keycap height (u) and top tilt (radians, positive =
// back edge higher). Upper rows lean towards the typist, like a real set.
export const ROW_PROFILE = [
  { height: 0.5, tilt: 0.16 },
  { height: 0.46, tilt: 0.09 },
  { height: 0.44, tilt: 0.0 },
  { height: 0.46, tilt: -0.08 },
  { height: 0.49, tilt: -0.13 },
];

// Key widths per row. Strings mark special keycaps:
// 'esc' / 'enter' accent caps, 'mod' darker modifier caps, a number is a blank alpha cap.
const ROWS = [
  [['esc', 1], ...Array(10).fill(['alpha', 1]), ['mod', 2]],
  [['mod', 1.5], ...Array(10).fill(['alpha', 1]), ['mod', 1.5]],
  [['mod', 1.75], ...Array(9).fill(['alpha', 1]), ['enter', 2.25]],
  [['mod', 2.25], ...Array(8).fill(['alpha', 1]), ['mod', 2.75]],
  [['mod', 1.5], ['mod', 1.25], ['space', 6.5], ['mod', 1.25], ['mod', 1.25], ['mod', 1.25]],
];

// Skill keys: [row, index within the row]. Order matches the HTML keyboard.
const SKILL_SLOTS = [
  [1, 2], [1, 3], [1, 4],
  [2, 2], [2, 3], [2, 4], [2, 5],
  [3, 2], [3, 3], [3, 4], [3, 5],
];

/**
 * Returns every key with its position, size, row and role.
 * @param {string[]} skillIds ids in HTML order (length 11)
 */
export function buildLayout(skillIds) {
  const slotToSkill = new Map(SKILL_SLOTS.map(([r, i], n) => [`${r}:${i}`, n]));
  const keys = [];
  ROWS.forEach((row, r) => {
    let x = 0;
    row.forEach(([kind, width], i) => {
      const skillIndex = slotToSkill.get(`${r}:${i}`);
      keys.push({
        row: r,
        width,
        kind: skillIndex === undefined ? kind : 'skill',
        skillId: skillIndex === undefined ? null : skillIds[skillIndex],
        skillIndex: skillIndex ?? -1,
        x: x + width / 2 - ROW_UNITS / 2,
        z: r - (ROWS.length - 1) / 2,
      });
      x += width;
    });
  });
  return keys;
}

// Centre of the skill cluster, used to frame the camera on narrow screens.
export function clusterCentre(keys) {
  const skills = keys.filter((k) => k.kind === 'skill');
  const xs = skills.map((k) => k.x);
  const zs = skills.map((k) => k.z);
  return {
    x: (Math.min(...xs) + Math.max(...xs)) / 2,
    z: (Math.min(...zs) + Math.max(...zs)) / 2,
  };
}
