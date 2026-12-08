export const CANVAS_W = 1600;
export const CANVAS_H = 893;
export const WALL_BOUNDS = { left: 240, right: 1265, top: 62, bottom: 640 } as const;
export const LEDGE_BOUNDS = { left: 420, right: 1226, footY: 669 } as const;
export const SPINE_W = 17.4;
export const SPINE_GAP = 0.9;
export const SPINE_PITCH = 18.3;
export const COVER_SIZE = 120;
export const COVER_GAP = 9;
export const COVER_STEP = 129;
export const COVER_FOCUS_MARGIN = 22;

export const ROOM_PHOTO_URL =
  '/record-room.webp';

export interface IllustratedSeed {
  title: string;
  artist: string;
  year: number;
  color: string;
  grade: string;
  price: number;
  firstTrack: string;
  cover: string;
}

export interface RecordItem {
  title: string;
  artist: string;
  year: number;
  color: string;
  grade: string;
  price: number;
  firstTrack: string;
  cover: string;
  illustrated: boolean;
  illustratedIndex: number;
  motifIndex: number;
  shelfIndex: number;
  spineHeight: number;
  lean: number;
  textColor: string;
  labelColor: string;
}

export interface LayoutMetrics {
  scale: number;
  visLeft: number;
  visRight: number;
  visTop: number;
  visBottom: number;
  wallLeft: number;
  wallRight: number;
  wallTop: number;
  wallBottom: number;
  wallWidth: number;
  wallHeight: number;
  isCompact: boolean;
  visibleSpineCount: number;
  visibleStart: number;
  visibleEnd: number;
  shelfLeft: number;
  recordStageScale: number;
  recordStageOffsetX: number;
  recordStageOffsetY: number;
}

export interface AudioParams {
  rootMidi: number;
  scale: number[];
  bpm: number;
  order: number[];
}

export const ILLUSTRATED_ALBUMS: IllustratedSeed[] = [
  {
    title: 'Cautionary Bloom',
    artist: 'Odessa Vale',
    year: 2017,
    color: '#f2d312',
    grade: 'VG+',
    price: 30,
    firstTrack: 'Moth Season',
    cover:
      '/record-covers/optimized/01.webp',
  },
  {
    title: 'Salt Arcade',
    artist: 'The Paper Moths',
    year: 2011,
    color: '#d8ccb0',
    grade: 'NM',
    price: 26,
    firstTrack: 'Low Tide Hymn',
    cover:
      '/record-covers/optimized/02.webp',
  },
  {
    title: 'Mesa Hours',
    artist: 'Lumen Kato',
    year: 2019,
    color: '#2c8c84',
    grade: 'NM',
    price: 28,
    firstTrack: 'Dry Lightning',
    cover:
      '/record-covers/optimized/03.webp',
  },
  {
    title: 'Slow Orbit',
    artist: 'Wren Halloway',
    year: 2021,
    color: '#e7c2c3',
    grade: 'M',
    price: 34,
    firstTrack: 'Apogee',
    cover:
      '/record-covers/optimized/04.webp',
  },
  {
    title: 'Third Summer',
    artist: 'Kid Meridian',
    year: 2016,
    color: '#ee4f4d',
    grade: 'VG+',
    price: 24,
    firstTrack: 'Blue Jacket',
    cover:
      '/record-covers/optimized/05.webp',
  },
  {
    title: 'Profile in Grey',
    artist: 'Imani Rhodes',
    year: 2014,
    color: '#18181a',
    grade: 'NM',
    price: 32,
    firstTrack: 'Upturned',
    cover:
      '/record-covers/optimized/06.webp',
  },
  {
    title: 'Kaleido',
    artist: 'Sable Arcade',
    year: 2009,
    color: '#d65f2a',
    grade: 'VG',
    price: 19,
    firstTrack: 'Diamond Eyes',
    cover:
      '/record-covers/optimized/07.webp',
  },
  {
    title: 'Night Swim',
    artist: 'Nova Tern',
    year: 2022,
    color: '#222a6c',
    grade: 'M',
    price: 36,
    firstTrack: 'Portal',
    cover:
      '/record-covers/optimized/08.webp',
  },
  {
    title: 'Soft Machines',
    artist: 'Halcyon Dept',
    year: 2018,
    color: '#d61f5b',
    grade: 'NM',
    price: 27,
    firstTrack: 'Bloomfilter',
    cover:
      '/record-covers/optimized/09.webp',
  },
  {
    title: 'Field Recordings',
    artist: 'Marlo Finch',
    year: 2013,
    color: '#b6995c',
    grade: 'VG+',
    price: 22,
    firstTrack: 'Bare Tree',
    cover:
      '/record-covers/optimized/10.webp',
  },
  {
    title: 'Red Room',
    artist: 'Ottoline',
    year: 2020,
    color: '#c5141d',
    grade: 'NM',
    price: 29,
    firstTrack: 'Eyes Closed',
    cover:
      '/record-covers/optimized/11.webp',
  },
  {
    title: 'Static Bloom',
    artist: 'Glass Canyon',
    year: 2015,
    color: '#0d0d0f',
    grade: 'VG+',
    price: 25,
    firstTrack: 'Carrier Wave',
    cover:
      '/record-covers/optimized/12.webp',
  },
];

export const PLAIN_ALBUM_SEEDS: readonly (readonly [string, string, string, string])[] = [
  ['Harbour Lights', 'Tessa Quill', '#3d6b8e', 'Pier Fog'],
  ['Paper Planets', 'Moss & Ivory', '#8a9a5b', 'Folded Sky'],
  ['Good Static', 'Rue Calder', '#e08a2e', 'FM Drift'],
  ['Lowlands', 'The Fennel Club', '#5c4a3d', 'Peat & Mist'],
  ['Undertow', 'Mira Sol', '#1f4e5f', 'Currents'],
  ['Golden Hour Tapes', 'Bo Lindqvist', '#d9a441', 'Reel Four'],
  ['After the Parade', 'June Okafor', '#b23a48', 'Confetti Dust'],
  ['Small Engines', 'Pilot Year', '#6c757d', 'Idle Hum'],
  ['Velvet Static', 'Anouk Vey', '#6a3d9a', 'Late Signal'],
  ['Northern Rooms', 'Hollis Park', '#3a5a40', 'Glass Porch'],
  ['Saltwater Hymns', 'Dune Choir', '#7fb7be', 'Breakwater'],
  ['Plain Language', 'Ada Brandt', '#e9e2d0', 'Margin Note'],
  ['Long Division', 'Kestrel Hours', '#c1440e', 'Remainder'],
  ['Second Light', 'Yuki Marrow', '#f0a6ca', 'Pale Dawn'],
  ['Night Buses', 'Tom Ferrant', '#14213d', 'Last Stop'],
  ['Green Room', 'Sunday Static', '#2a9d8f', 'Tuning Fork'],
  ['Loose Change', 'Petra Vale', '#9c6644', 'Copper Line'],
  ['Halfway Houses', 'The Quiet Sea', '#577590', 'Midway'],
  ['Tangerine Sky', 'Lola Beck', '#f3722c', 'Citrus Air'],
  ['Open Windows', 'Arlo Senn', '#a7c957', 'Draft'],
  ['Minor Planets', 'Odd Numbers', '#4a4e69', 'Perihelion'],
  ['Paper Tigers', 'Ines Roux', '#e63946', 'Origami'],
  ['Slow Dissolve', 'Hana Whit', '#cdb4db', 'Fade Out'],
  ['Bright Corners', 'Field Day', '#ffb703', 'Sunroom'],
  ['Cold Harbour', 'Elias Rook', '#264653', 'Bell Buoy'],
  ['Sugar Glass', 'Mono Lake', '#ff8fab', 'Shatter'],
  ['The Long Way', 'Cass Arden', '#606c38', 'Detour'],
  ['Quiet Riot Act', 'Vera Lune', '#22223b', 'Hush'],
  ['Tin Roof', 'Delta Fold', '#bc6c25', 'First Rain'],
  ['Swimmers', 'Oslo Fern', '#48cae4', 'Laps'],
  ['Homecoming', 'Nell Travers', '#7f5539', 'Porch Lamp'],
  ['Parallels', 'Atlas Minor', '#e5e5e5', 'Twin Lines'],
];

const GRADES = ['VG+', 'NM', 'VG', 'M'] as const;

export function parseHex(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return {
    r: (n >> 16) & 255,
    g: (n >> 8) & 255,
    b: n & 255,
  };
}

export function isLightColor(hex: string): boolean {
  const { r, g, b } = parseHex(hex);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.54;
}

export function spineTextColor(hex: string): string {
  return isLightColor(hex) ? '#17181c' : '#f6f3ec';
}

export function shadeHex(hex: string, amount: number): string {
  const { r, g, b } = parseHex(hex);
  const mix = (c: number) =>
    Math.max(
      0,
      Math.min(255, Math.round(amount >= 0 ? c + (255 - c) * amount : c * (1 + amount)))
    );
  return (
    '#' +
    [mix(r), mix(g), mix(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  );
}

function escapeXml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildPlainCoverSvg(
  album: { title: string; artist: string; year: number; color: string },
  motifIndex: number
): string {
  const light = isLightColor(album.color);
  const fg = light ? '#17181c' : '#f6f3ec';
  const motifFill = light ? shadeHex(album.color, -0.14) : shadeHex(album.color, 0.16);
  const motifStroke = light ? shadeHex(album.color, -0.18) : shadeHex(album.color, 0.22);

  let motifMarkup = '';
  const m = motifIndex % 5;

  if (m === 0) {
    const radii = [32, 62, 92, 122, 152];
    motifMarkup = radii
      .map(
        (r) =>
          `<circle cx="240" cy="238" r="${r}" fill="none" stroke="${motifStroke}" stroke-width="5" />`
      )
      .join('');
  } else if (m === 1) {
    const stripes: string[] = [];
    for (let x = -220; x <= 640; x += 48) {
      stripes.push(
        `<line x1="${x}" y1="0" x2="${x - 240}" y2="480" stroke="${motifFill}" stroke-width="18" />`
      );
    }
    motifMarkup = `<g opacity="0.88">${stripes.join('')}</g>`;
  } else if (m === 2) {
    motifMarkup = `
      <circle cx="240" cy="216" r="88" fill="${motifFill}" />
      <rect x="0" y="284" width="480" height="58" fill="${motifStroke}" opacity="0.72" />
    `;
  } else if (m === 3) {
    const dots: string[] = [];
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 6; col++) {
        const cx = 86 + col * 62;
        const cy = 112 + row * 48;
        const dist = Math.hypot(col - 2.5, row - 2.5);
        const r = Math.max(4, Math.round((18 - dist * 3.6) * 10) / 10);
        dots.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${motifFill}" />`);
      }
    }
    motifMarkup = dots.join('');
  } else {
    const heights = [36, 72, 118, 64, 154, 192, 126, 174, 108, 148, 84, 112, 54, 40];
    motifMarkup = heights
      .map((h, i) => {
        const x = 68 + i * 25;
        const y = 240 - h / 2;
        return `<rect x="${x}" y="${y}" width="14" height="${h}" rx="7" fill="${motifFill}" />`;
      })
      .join('');
  }

  const words = album.title.toUpperCase().split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > 13 && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur);

  const titleSize = lines.some((l) => l.length > 12) ? 38 : 44;
  const baseY = 442 - (lines.length - 1) * (titleSize * 0.96);
  const titleTspans = lines
    .map(
      (line, idx) =>
        `<tspan x="32" y="${Math.round(baseY + idx * titleSize * 0.96)}">${escapeXml(
          line
        )}</tspan>`
    )
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480" width="480" height="480">
    <rect width="480" height="480" fill="${album.color}" />
    ${motifMarkup}
    <text x="32" y="48" fill="${fg}" font-family="Manrope, Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="800" letter-spacing="1.4">${escapeXml(
      album.artist.toUpperCase()
    )}</text>
    <text x="448" y="48" text-anchor="end" fill="${fg}" opacity="0.72" font-family="JetBrains Mono, ui-monospace, Menlo, monospace" font-size="16" font-weight="500">${album.year}</text>
    <text fill="${fg}" font-family="Manrope, Helvetica Neue, Arial, sans-serif" font-size="${titleSize}" font-weight="800" letter-spacing="-1.4">${titleTspans}</text>
  </svg>`;

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

export function buildShelfRecords(): RecordItem[] {
  const plainAlbums = PLAIN_ALBUM_SEEDS.map(([title, artist, color, firstTrack], pIdx) => {
    const year = 1998 + (pIdx % 27);
    const motifIndex = pIdx % 5;
    return {
      title,
      artist,
      year,
      color,
      grade: GRADES[pIdx % 4],
      price: 14 + ((pIdx * 5 + 3) % 23),
      firstTrack,
      cover: buildPlainCoverSvg({ title, artist, year, color }, motifIndex),
      illustrated: false,
      illustratedIndex: -1,
      motifIndex,
    };
  });

  const shelf: Omit<RecordItem, 'shelfIndex' | 'spineHeight' | 'lean' | 'textColor' | 'labelColor'>[] = [];
  let plainCursor = 0;

  for (let i = 0; i < ILLUSTRATED_ALBUMS.length; i++) {
    shelf.push({
      ...ILLUSTRATED_ALBUMS[i],
      illustrated: true,
      illustratedIndex: i,
      motifIndex: -1,
    });

    const followCount = (i + 1) % 3 === 0 ? 2 : 3;
    for (let j = 0; j < followCount; j++) {
      shelf.push(plainAlbums[plainCursor++]);
    }
  }

  return shelf.map((rec, idx) => {
    const spineHeight = 101 + ((idx * 7 + (idx % 3) * 4 + 2) % 11);
    const lean = Math.round((((idx * 37 + 13) % 171) / 100 - 0.85) * 100) / 100;
    return {
      ...rec,
      shelfIndex: idx,
      spineHeight,
      lean,
      textColor: spineTextColor(rec.color),
      labelColor: isLightColor(rec.color) ? shadeHex(rec.color, -0.06) : shadeHex(rec.color, 0.14),
    };
  });
}

export function computeLayout(vw: number, vh: number, totalSpines: number): LayoutMetrics {
  const scale = Math.max(vw / CANVAS_W, vh / CANVAS_H);
  const visW = vw / scale;
  const visH = vh / scale;
  const visLeft = (CANVAS_W - visW) / 2;
  const visRight = CANVAS_W - visLeft;
  const visTop = (CANVAS_H - visH) / 2;
  const visBottom = CANVAS_H - visTop;

  const wallLeft = Math.max(WALL_BOUNDS.left, visLeft + 8);
  const wallRight = Math.min(WALL_BOUNDS.right, visRight - 8);
  const wallTop = Math.max(WALL_BOUNDS.top, visTop + 8);
  const wallBottom = Math.min(WALL_BOUNDS.bottom, visBottom - 8);
  const wallWidth = Math.max(240, wallRight - wallLeft);
  const wallHeight = Math.max(300, wallBottom - wallTop);
  const isCompact = wallWidth < 700;

  const ledgeLeft = Math.max(LEDGE_BOUNDS.left, visLeft + 8);
  const ledgeRight = Math.min(LEDGE_BOUNDS.right, visRight - 8);
  const visLedgeWidth = Math.max(SPINE_PITCH, ledgeRight - ledgeLeft);
  const visibleSpineCount = Math.min(
    totalSpines,
    Math.max(1, Math.floor((visLedgeWidth + SPINE_GAP) / SPINE_PITCH))
  );

  let visibleStart = 0;
  if (visibleSpineCount < totalSpines) {
    const ledgeCenterX = (ledgeLeft + ledgeRight) / 2;
    const idealCenterIdx = (ledgeCenterX - LEDGE_BOUNDS.left) / SPINE_PITCH;
    visibleStart = Math.round(idealCenterIdx - visibleSpineCount / 2);
    visibleStart = Math.max(0, Math.min(totalSpines - visibleSpineCount, visibleStart));
  }
  const visibleEnd = visibleStart + visibleSpineCount - 1;
  const rowWidth = visibleSpineCount * SPINE_W + (visibleSpineCount - 1) * SPINE_GAP;
  const shelfLeft = ledgeLeft + (visLedgeWidth - rowWidth) / 2;

  let recordStageScale = 1;
  let recordStageOffsetX = 0;
  let recordStageOffsetY = 0;
  if (wallWidth < 560) {
    recordStageScale = Math.max(0.68, Math.min(1, (wallWidth - 36) / 416));
    recordStageOffsetX = Math.round(-47 * recordStageScale);
    recordStageOffsetY = -22;
  }

  return {
    scale,
    visLeft,
    visRight,
    visTop,
    visBottom,
    wallLeft,
    wallRight,
    wallTop,
    wallBottom,
    wallWidth,
    wallHeight,
    isCompact,
    visibleSpineCount,
    visibleStart,
    visibleEnd,
    shelfLeft,
    recordStageScale,
    recordStageOffsetX,
    recordStageOffsetY,
  };
}

export function computeCoverTrackX(wallWidth: number, focusIndex: number): number {
  const itemCenter = focusIndex * COVER_STEP + COVER_FOCUS_MARGIN + COVER_SIZE / 2;
  return wallWidth / 2 - itemCenter;
}

export function deriveAudioParams(shelfIndex: number): AudioParams {
  const roots = [48, 50, 52, 53, 55, 57, 59, 60, 45, 47, 51, 54];
  const scales = [
    [0, 2, 4, 7, 9, 11],
    [0, 2, 3, 5, 7, 9],
    [0, 2, 4, 6, 7, 11],
    [0, 2, 3, 7, 8, 10],
  ];
  const rootMidi = roots[shelfIndex % roots.length] + (Math.floor(shelfIndex / 12) % 2 ? 2 : 0);
  const scale = scales[shelfIndex % scales.length];
  const bpm = 64 + ((shelfIndex * 11) % 44);

  const order: number[] = [];
  let seed = (shelfIndex + 1) * 19 + 7;
  for (let i = 0; i < 8; i++) {
    seed = (seed * 31 + 17) % 97;
    order.push(seed % 6);
  }

  return { rootMidi, scale, bpm, order };
}
