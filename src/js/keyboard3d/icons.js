// Keycap legends. SVG icons are bundled as text (no extra requests) and drawn
// into one texture atlas with a 256 × 256 px cell per keycap (NFR-01).
// Sources and licences: LICENSES.md. Only four logos (Angular, React, Django,
// Android) are used; the other seven keys have original symbols.

import { CanvasTexture, SRGBColorSpace } from 'three';
import angular from '../../assets/icons/angular.svg?raw';
import react from '../../assets/icons/react.svg?raw';
import django from '../../assets/icons/django.svg?raw';
import android from '../../assets/icons/android.svg?raw';
import cpp from '../../assets/icons/cpp.svg?raw';
import java from '../../assets/icons/java.svg?raw';
import postgresql from '../../assets/icons/postgresql.svg?raw';
import drf from '../../assets/icons/drf.svg?raw';
import wireshark from '../../assets/icons/wireshark.svg?raw';
import metasploit from '../../assets/icons/metasploit.svg?raw';
import sguil from '../../assets/icons/sguil.svg?raw';

export const CELL = 256;
export const ATLAS_COLUMNS = 4;
export const ATLAS_ROWS = 4;

export const GROUP_COLORS = {
  lang: '#6d28d9',
  data: '#0e7490',
  web: '#4338ca',
  mobile: '#047857',
  security: '#a21caf',
};

// Logo colours: Django keeps its official colour (#092E20); Android uses the
// colour from Google's brand page; Angular and React use a single solid colour.
const ICONS = {
  cpp: { svg: cpp, color: GROUP_COLORS.lang },
  java: { svg: java, color: GROUP_COLORS.lang },
  postgresql: { svg: postgresql, color: GROUP_COLORS.data },
  angular: { svg: angular, color: '#c3002f', fill: true },
  react: { svg: react, color: '#087ea4', fill: true },
  django: { svg: django, color: '#092e20', fill: true },
  drf: { svg: drf, color: GROUP_COLORS.web },
  android: { svg: android, color: '#34a853', fill: true },
  wireshark: { svg: wireshark, color: GROUP_COLORS.security },
  metasploit: { svg: metasploit, color: GROUP_COLORS.security },
  sguil: { svg: sguil, color: GROUP_COLORS.security },
};

function svgImage(svg, color, fill) {
  let text = svg.replace(/currentColor/g, color);
  text = text.replace('<svg ', `<svg width="${CELL}" height="${CELL}" ${fill ? `fill="${color}" ` : ''}`);
  const url = URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' }));
  const image = new Image();
  image.decoding = 'async';
  image.src = url;
  return image.decode().then(() => image).finally(() => URL.revokeObjectURL(url));
}

/** Cell offset (in UV units) of the atlas cell for skill number `index`. */
export function atlasOffset(index) {
  const col = index % ATLAS_COLUMNS;
  const row = Math.floor(index / ATLAS_COLUMNS);
  return [col / ATLAS_COLUMNS, 1 - (row + 1) / ATLAS_ROWS];
}

/**
 * @param {{id: string, group: string}[]} skills in HTML order
 * @returns {Promise<CanvasTexture>}
 */
export async function buildAtlas(skills) {
  const canvas = document.createElement('canvas');
  canvas.width = CELL * ATLAS_COLUMNS;
  canvas.height = CELL * ATLAS_ROWS;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const images = await Promise.all(skills.map(({ id }) => {
    const icon = ICONS[id];
    return icon ? svgImage(icon.svg, icon.color, icon.fill) : Promise.resolve(null);
  }));

  skills.forEach(({ group }, index) => {
    const x = (index % ATLAS_COLUMNS) * CELL;
    const y = Math.floor(index / ATLAS_COLUMNS) * CELL;
    const size = CELL * 0.58;
    if (images[index]) ctx.drawImage(images[index], x + (CELL - size) / 2, y + CELL * 0.13, size, size);
    // Group colour bar near the front edge of the keycap.
    ctx.fillStyle = GROUP_COLORS[group] || GROUP_COLORS.lang;
    const barW = CELL * 0.2;
    ctx.beginPath();
    ctx.roundRect(x + (CELL - barW) / 2, y + CELL * 0.78, barW, CELL * 0.035, CELL * 0.02);
    ctx.fill();
  });

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}
