export interface PixelLayer {
  d: string;
  fill: 'currentColor' | 'accent' | 'secondary' | 'highlight' | 'ink';
}

export interface PixelIconDef {
  name: string;
  label: string;
  layers: PixelLayer[];
}

/**
 * Hand-crafted 16x16 integer-grid pixel art SVG icon set for gbkt.
 * Every path snaps to whole integer pixels for crispEdges rendering.
 */
export const PIXEL_ICONS = {
  cartridge: {
    name: 'cartridge',
    label: 'Cartridge',
    layers: [
      {
        fill: 'currentColor',
        d: 'M2 1h10v1h1v1h1v12H2V1zm1 1v12h10V4h-1V3h-1V2H3z',
      },
      {
        fill: 'secondary',
        d: 'M4 3h6v1H4V3zm0 2h8v1H4V5z',
      },
      {
        fill: 'accent',
        d: 'M4 7h8v5H4V7z',
      },
      {
        fill: 'highlight',
        d: 'M5 8h2v2H5V8zm2 2h2v1H7v-1z',
      },
      {
        fill: 'highlight',
        d: 'M6 13h4v1H6v-1z',
      },
    ],
  },

  dpad: {
    name: 'dpad',
    label: 'D-Pad',
    layers: [
      {
        fill: 'currentColor',
        d: 'M5 1h6v4h4v6h-4v4H5v-4H1V5h4V1zm1 1v4H2v4h4v4h4v-4h4V6h-4V2H6z',
      },
      {
        fill: 'accent',
        d: 'M7 3h2v1H7V3zm0 9h2v1H7v-1zM3 7h1v2H3V7zm9 0h1v2h-1V7z',
      },
      {
        fill: 'secondary',
        d: 'M7 7h2v2H7V7z',
      },
    ],
  },

  kotlin: {
    name: 'kotlin',
    label: 'Kotlin Prism',
    layers: [
      {
        fill: 'secondary',
        d: 'M2 2h6v2H2V2zm0 2h4v2H2V4zm0 2h2v2H2V6z',
      },
      {
        fill: 'accent',
        d: 'M8 2h6v2H8V2zM6 4h6v2H6V4zM4 6h6v2H4V6zM2 8h6v2H2V8zm0 2h4v2H2v-2zm0 2h2v2H2v-2z',
      },
      {
        fill: 'highlight',
        d: 'M8 8h2v2H8V8zm-2 2h6v2H6v-2zm-2 2h10v2H4v-2z',
      },
    ],
  },

  cpu: {
    name: 'cpu',
    label: 'LR35902 Silicon',
    layers: [
      {
        fill: 'secondary',
        d: 'M4 1h2v2H4V1zm3 0h2v2H7V1zm3 0h2v2h-2V1zM4 13h2v2H4v-2zm3 0h2v2H7v-2zm3 0h2v2h-2v-2zM1 4h2v2H1V4zm0 3h2v2H1V7zm0 3h2v2H1v-2zm12-6h2v2h-2V4zm0 3h2v2h-2V7zm0 3h2v2h-2v-2z',
      },
      {
        fill: 'currentColor',
        d: 'M3 3h10v10H3V3zm1 1v8h8V4H4z',
      },
      {
        fill: 'accent',
        d: 'M6 6h4v4H6V6z',
      },
      {
        fill: 'highlight',
        d: 'M6 6h2v1H6V6z',
      },
    ],
  },

  sprite: {
    name: 'sprite',
    label: '8-Bit Sprite',
    layers: [
      {
        fill: 'accent',
        d: 'M4 2h8v2H4V2zM3 4h10v5H3V4z',
      },
      {
        fill: 'highlight',
        d: 'M5 5h2v2H5V5zm4 0h2v2H9V5z',
      },
      {
        fill: 'ink',
        d: 'M6 6h1v1H6V6zm4 0h1v1h-1V6z',
      },
      {
        fill: 'secondary',
        d: 'M4 9h8v3H4V9zM2 9h2v2H2V9zm10 0h2v2h-2V9z',
      },
      {
        fill: 'currentColor',
        d: 'M4 12h3v2H4v-2zm5 0h3v2H9v-2z',
      },
    ],
  },

  palette: {
    name: 'palette',
    label: 'GBC Palettes',
    layers: [
      {
        fill: 'currentColor',
        d: 'M1 2h14v12H1V2zm1 1v10h12V3H2z',
      },
      {
        fill: 'accent',
        d: 'M3 4h5v4H3V4z',
      },
      {
        fill: 'secondary',
        d: 'M8 4h5v4H8V4z',
      },
      {
        fill: 'highlight',
        d: 'M3 8h5v4H3V8z',
      },
      {
        fill: 'currentColor',
        d: 'M8 8h5v4H8V8z',
      },
    ],
  },

  sound: {
    name: 'sound',
    label: 'Chiptune Audio',
    layers: [
      {
        fill: 'currentColor',
        d: 'M6 2h8v3H6V2zM6 5h2v7H6V5zm6 0h2v6h-2V5z',
      },
      {
        fill: 'accent',
        d: 'M3 10h5v4H3v-4zm6-1h5v4H9V9z',
      },
      {
        fill: 'highlight',
        d: 'M7 3h6v1H7V3zM4 11h2v1H4v-1zm6-1h2v1h-2v-1z',
      },
    ],
  },

  bank: {
    name: 'bank',
    label: 'ROM Banks',
    layers: [
      {
        fill: 'currentColor',
        d: 'M2 2h12v3H2V2zm0 4h12v3H2V6zm0 4h12v4H2v-4z',
      },
      {
        fill: 'accent',
        d: 'M3 3h2v1H3V3zm0 4h2v1H3V7zm0 4h2v2H3v-2z',
      },
      {
        fill: 'highlight',
        d: 'M11 3h2v1h-2V3zm0 4h2v1h-2V7zm0 4h2v2h-2v-2z',
      },
      {
        fill: 'secondary',
        d: 'M6 3h4v1H6V3zm0 4h4v1H6V7zm0 4h4v2H6v-2z',
      },
    ],
  },

  emulator: {
    name: 'emulator',
    label: 'Handheld Emulator',
    layers: [
      {
        fill: 'currentColor',
        d: 'M3 1h10v14H3V1zm1 1v12h8V2H4z',
      },
      {
        fill: 'accent',
        d: 'M5 3h6v5H5V3z',
      },
      {
        fill: 'highlight',
        d: 'M6 4h2v2H6V4z',
      },
      {
        fill: 'secondary',
        d: 'M5 10h3v1H5v-1zm1-1h1v3H6V9z',
      },
      {
        fill: 'highlight',
        d: 'M10 9h1v1h-1V9zm-1 1h1v1H9v-1z',
      },
    ],
  },

  shield: {
    name: 'shield',
    label: 'Static Analysis',
    layers: [
      {
        fill: 'currentColor',
        d: 'M3 1h10v7h-1v2h-1v2H9v2H7v-2H5v-2H4V8H3V1zm1 1v6h1v2h1v2h2v1h0v-1h2v-2h1V8h1V2H4z',
      },
      {
        fill: 'accent',
        d: 'M5 7h2v2H5V7zm2 2h2v2H7V9zm2-2h2v2H9V7zm2-2h1v2h-1V5z',
      },
    ],
  },

  bolt: {
    name: 'bolt',
    label: '60 FPS Engine',
    layers: [
      {
        fill: 'highlight',
        d: 'M8 1h4v2h-1v2h-1v2h4v2h-2v2h-2v2H8v2H6v-2h1v-2h1V9H4V7h2V5h1V3h1V1z',
      },
      {
        fill: 'accent',
        d: 'M9 2h2v2h-1v2H9V2zM7 9h4v2H9v2H7V9z',
      },
    ],
  },

  terminal: {
    name: 'terminal',
    label: 'CLI & Gradle',
    layers: [
      {
        fill: 'currentColor',
        d: 'M1 2h14v12H1V2zm1 1v10h12V3H2z',
      },
      {
        fill: 'accent',
        d: 'M4 5h2v1H4V5zm2 1h2v1H6V6zm2 1h1v2H8V7zM6 9h2v1H6V9zm-2 1h2v1H4v-1z',
      },
      {
        fill: 'highlight',
        d: 'M9 10h4v1H9v-1z',
      },
    ],
  },

  star: {
    name: 'star',
    label: 'Arcade Star',
    layers: [
      {
        fill: 'highlight',
        d: 'M7 1h2v3h2v1h4v2h-2v2h-1v2h1v3h-2v-1H9v-1H7v1H5v1H3v-3h1V9H3V7H1V5h4V4h2V1z',
      },
      {
        fill: 'accent',
        d: 'M7 4h2v3H7V4zm-1 3h4v2H6V7z',
      },
    ],
  },

  github: {
    name: 'github',
    label: 'GitHub',
    layers: [
      {
        fill: 'currentColor',
        d: 'M3 2h2v2h6V2h2v4h1v5h-2v2h-2v2H6v-2H4v-2H2V6h1V2zm1 5v3h2v1h4v-1h2V7H4z',
      },
      {
        fill: 'accent',
        d: 'M5 8h2v2H5V8zm4 0h2v2H9V8z',
      },
    ],
  },

  copy: {
    name: 'copy',
    label: 'Copy Command',
    layers: [
      {
        fill: 'currentColor',
        d: 'M5 1h9v10h-2V3H5V1zM2 4h9v11H2V4zm1 1v9h7V5H3z',
      },
      {
        fill: 'accent',
        d: 'M5 7h3v1H5V7zm0 2h3v1H5V9zm0 2h2v1H5v-1z',
      },
    ],
  },

  check: {
    name: 'check',
    label: 'Copied',
    layers: [
      {
        fill: 'accent',
        d: 'M13 3h2v2h-2V3zm-2 2h2v2h-2V5zM9 7h2v2H9V7zM7 9h2v2H7V9zM5 11h2v2H5v-2zM3 9h2v2H3V9zM1 7h2v2H1V7z',
      },
    ],
  },

  play: {
    name: 'play',
    label: 'Play Motion',
    layers: [
      {
        fill: 'currentColor',
        d: 'M4 2h2v12H4V2zm2 1h2v10H6V3zm2 2h2v6H8V5zm2 2h2v2h-2V7z',
      },
    ],
  },

  pause: {
    name: 'pause',
    label: 'Pause Motion',
    layers: [
      {
        fill: 'currentColor',
        d: 'M3 2h4v12H3V2zm6 0h4v12H9V2z',
      },
    ],
  },
} as const satisfies Record<string, PixelIconDef>;

export type PixelIconName = keyof typeof PIXEL_ICONS;
