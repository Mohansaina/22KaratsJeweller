/**
 * 22 KARATS — Custom Grillz Configurator Pricing & Tooth Chart Data
 * Update per-tooth rates, metal multipliers, stone add-ons, and lead times here.
 */

export const BASE_PER_TOOTH_GBP = 55;

export const TOP_TEETH = [
  { id: 'T-R5', arch: 'top', position: 'R5', shortLabel: 'R2M', name: 'Top Right 2nd Premolar', type: 'molar', x: 34, y: 112, w: 30, h: 36, r: 8 },
  { id: 'T-R4', arch: 'top', position: 'R4', shortLabel: 'R1M', name: 'Top Right 1st Premolar', type: 'premolar', x: 67, y: 94, w: 30, h: 38, r: 8 },
  { id: 'T-R3', arch: 'top', position: 'R3', shortLabel: 'RC', name: 'Top Right Canine (Fang)', type: 'canine', x: 101, y: 78, w: 31, h: 43, r: 9 },
  { id: 'T-R2', arch: 'top', position: 'R2', shortLabel: 'RL', name: 'Top Right Lateral Incisor', type: 'incisor', x: 136, y: 69, w: 30, h: 41, r: 8 },
  { id: 'T-R1', arch: 'top', position: 'R1', shortLabel: 'R1', name: 'Top Right Central Incisor', type: 'central', x: 170, y: 64, w: 34, h: 44, r: 8 },
  { id: 'T-L1', arch: 'top', position: 'L1', shortLabel: 'L1', name: 'Top Left Central Incisor', type: 'central', x: 208, y: 64, w: 34, h: 44, r: 8 },
  { id: 'T-L2', arch: 'top', position: 'L2', shortLabel: 'LL', name: 'Top Left Lateral Incisor', type: 'incisor', x: 246, y: 69, w: 30, h: 41, r: 8 },
  { id: 'T-L3', arch: 'top', position: 'L3', shortLabel: 'LC', name: 'Top Left Canine (Fang)', type: 'canine', x: 280, y: 78, w: 31, h: 43, r: 9 },
  { id: 'T-L4', arch: 'top', position: 'L4', shortLabel: 'L1M', name: 'Top Left 1st Premolar', type: 'premolar', x: 315, y: 94, w: 30, h: 38, r: 8 },
  { id: 'T-L5', arch: 'top', position: 'L5', shortLabel: 'L2M', name: 'Top Left 2nd Premolar', type: 'molar', x: 348, y: 112, w: 30, h: 36, r: 8 },
];

export const BOTTOM_TEETH = [
  { id: 'B-R5', arch: 'bottom', position: 'R5', shortLabel: 'R2M', name: 'Bottom Right 2nd Premolar', type: 'molar', x: 36, y: 176, w: 29, h: 34, r: 8 },
  { id: 'B-R4', arch: 'bottom', position: 'R4', shortLabel: 'R1M', name: 'Bottom Right 1st Premolar', type: 'premolar', x: 69, y: 192, w: 29, h: 36, r: 8 },
  { id: 'B-R3', arch: 'bottom', position: 'R3', shortLabel: 'RC', name: 'Bottom Right Canine (Fang)', type: 'canine', x: 102, y: 204, w: 30, h: 40, r: 9 },
  { id: 'B-R2', arch: 'bottom', position: 'R2', shortLabel: 'RL', name: 'Bottom Right Lateral Incisor', type: 'incisor', x: 136, y: 212, w: 29, h: 38, r: 8 },
  { id: 'B-R1', arch: 'bottom', position: 'R1', shortLabel: 'R1', name: 'Bottom Right Central Incisor', type: 'central', x: 170, y: 215, w: 32, h: 39, r: 8 },
  { id: 'B-L1', arch: 'bottom', position: 'L1', shortLabel: 'L1', name: 'Bottom Left Central Incisor', type: 'central', x: 208, y: 215, w: 32, h: 39, r: 8 },
  { id: 'B-L2', arch: 'bottom', position: 'L2', shortLabel: 'LL', name: 'Bottom Left Lateral Incisor', type: 'incisor', x: 245, y: 212, w: 29, h: 38, r: 8 },
  { id: 'B-L3', arch: 'bottom', position: 'L3', shortLabel: 'LC', name: 'Bottom Left Canine (Fang)', type: 'canine', x: 279, y: 204, w: 30, h: 40, r: 9 },
  { id: 'B-L4', arch: 'bottom', position: 'L4', shortLabel: 'L1M', name: 'Bottom Left 1st Premolar', type: 'premolar', x: 313, y: 192, w: 29, h: 36, r: 8 },
  { id: 'B-L5', arch: 'bottom', position: 'L5', shortLabel: 'L2M', name: 'Bottom Left 2nd Premolar', type: 'molar', x: 346, y: 176, w: 29, h: 34, r: 8 },
];

export const ALL_TEETH = [...TOP_TEETH, ...BOTTOM_TEETH];

export const GRILLZ_PRESETS = [
  {
    id: 'single',
    label: 'Single Tooth',
    teeth: ['T-R2'],
  },
  {
    id: 'top-6',
    label: 'Top 6',
    teeth: ['T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3'],
  },
  {
    id: 'bottom-6',
    label: 'Bottom 6',
    teeth: ['B-R3', 'B-R2', 'B-R1', 'B-L1', 'B-L2', 'B-L3'],
  },
  {
    id: 'top-bottom-6',
    label: 'Top & Bottom 6',
    teeth: [
      'T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3',
      'B-R3', 'B-R2', 'B-R1', 'B-L1', 'B-L2', 'B-L3',
    ],
  },
  {
    id: 'top-8',
    label: 'Top 8',
    teeth: ['T-R4', 'T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3', 'T-L4'],
  },
  {
    id: 'full-set',
    label: 'Full Set (10x10)',
    teeth: ALL_TEETH.map((t) => t.id),
  },
  {
    id: 'fangs',
    label: 'Open Face / Fangs',
    teeth: ['T-R3', 'T-L3', 'B-R3', 'B-L3'],
    recommendedStyle: 'open-face',
  },
];

export const METAL_OPTIONS = [
  {
    id: '9ct-yellow',
    label: '9ct Yellow Gold',
    karat: '9ct Gold',
    tone: 'Yellow',
    multiplier: 1.5,
    swatch: 'linear-gradient(135deg, #f4df9a 0%, #cfa75e 55%, #e9c97b 100%)',
    previewFill: '#e2c06d',
    previewStroke: '#9c7829',
  },
  {
    id: '9ct-white',
    label: '9ct White Gold',
    karat: '9ct Gold',
    tone: 'White',
    multiplier: 1.6,
    swatch: 'linear-gradient(135deg, #ffffff 0%, #cfd4dc 55%, #f3f4f6 100%)',
    previewFill: '#e6e9ef',
    previewStroke: '#8b929d',
  },
  {
    id: '9ct-rose',
    label: '9ct Rose Gold',
    karat: '9ct Gold',
    tone: 'Rose',
    multiplier: 1.55,
    swatch: 'linear-gradient(135deg, #f5c9b8 0%, #cc8b73 55%, #ecc1af 100%)',
    previewFill: '#dfa48e',
    previewStroke: '#9e5d47',
  },
  {
    id: '14ct-yellow',
    label: '14ct Yellow Gold',
    karat: '14ct Gold',
    tone: 'Yellow',
    multiplier: 2.25,
    swatch: 'linear-gradient(135deg, #f8e296 0%, #c9993c 55%, #f0cf73 100%)',
    previewFill: '#e5bc5b',
    previewStroke: '#946a18',
  },
  {
    id: '14ct-white',
    label: '14ct White Gold',
    karat: '14ct Gold',
    tone: 'White',
    multiplier: 2.35,
    swatch: 'linear-gradient(135deg, #ffffff 0%, #d4dae2 55%, #eef1f5 100%)',
    previewFill: '#ebeff4',
    previewStroke: '#7f8793',
  },
  {
    id: '14ct-rose',
    label: '14ct Rose Gold',
    karat: '14ct Gold',
    tone: 'Rose',
    multiplier: 2.3,
    swatch: 'linear-gradient(135deg, #f8cfc0 0%, #c98067 55%, #efb9a5 100%)',
    previewFill: '#e09b82',
    previewStroke: '#96513a',
  },
  {
    id: '18ct-yellow',
    label: '18ct Yellow Gold',
    karat: '18ct Gold',
    tone: 'Yellow',
    multiplier: 2.95,
    swatch: 'linear-gradient(135deg, #ffe98f 0%, #c9921e 55%, #f7d560 100%)',
    previewFill: '#ecc14a',
    previewStroke: '#8d620c',
  },
  {
    id: '18ct-white',
    label: '18ct White Gold',
    karat: '18ct Gold',
    tone: 'White',
    multiplier: 3.05,
    swatch: 'linear-gradient(135deg, #ffffff 0%, #dce1e8 55%, #f5f7fa 100%)',
    previewFill: '#eef1f6',
    previewStroke: '#757e8a',
  },
  {
    id: '18ct-rose',
    label: '18ct Rose Gold',
    karat: '18ct Gold',
    tone: 'Rose',
    multiplier: 3.0,
    swatch: 'linear-gradient(135deg, #fbd4c5 0%, #c7775c 55%, #f1bda9 100%)',
    previewFill: '#e1957b',
    previewStroke: '#8d4831',
  },
  {
    id: '22ct-yellow',
    label: '22ct Yellow Gold',
    karat: '22ct Gold',
    tone: 'Yellow',
    multiplier: 3.65,
    swatch: 'linear-gradient(135deg, #fff099 0%, #d4940f 55%, #ffd84d 100%)',
    previewFill: '#f2c63b',
    previewStroke: '#8a5d05',
  },
];

export const DESIGN_STYLES = [
  {
    id: 'solid-classic',
    label: 'Solid Classic',
    subtitle: 'Smooth / High Polish Cap',
    perToothAddon: 0,
    supportsStones: false,
  },
  {
    id: 'open-face',
    label: 'Open Face / Cutout',
    subtitle: 'Window Frame Showing Natural Tooth',
    perToothAddon: 15,
    supportsStones: true,
  },
  {
    id: 'deep-cut',
    label: 'Deep Cut / Bar',
    subtitle: 'Sculpted Gap & Horizontal Bar Detail',
    perToothAddon: 20,
    supportsStones: true,
  },
  {
    id: 'diamond-cut',
    label: 'Diamond Cut / Textured',
    subtitle: 'Faceted Shimmer Without Stones',
    perToothAddon: 25,
    supportsStones: false,
  },
  {
    id: 'iced-out',
    label: 'Iced Out / Bust Down',
    subtitle: 'Full Honeycomb Pavé Stone Setting',
    perToothAddon: 45,
    supportsStones: true,
  },
];

export const FINISH_OPTIONS = [
  { id: 'high-polish', label: 'High Polish' },
  { id: 'brushed-matte', label: 'Brushed / Matte' },
  { id: 'hammered', label: 'Hammered' },
];

export const STONE_OPTIONS = [
  { id: 'none', label: 'No Stones', perToothAddon: 0 },
  { id: 'cz', label: 'AAA Cubic Zirconia', perToothAddon: 30 },
  { id: 'moissanite', label: 'VVS Moissanite', perToothAddon: 75 },
  { id: 'lab-diamond', label: 'Lab-Grown Diamonds (VVS/VS)', perToothAddon: 135 },
  { id: 'natural-diamond', label: 'Natural Diamonds (VVS/VS)', perToothAddon: 210 },
];

export const MOLD_KIT_PRICE_GBP = 25;
export const RUSH_PRODUCTION_PRICE_GBP = 95;

export function formatToothSummary(selectedIds) {
  if (!selectedIds.length) return 'None selected';
  const topCount = selectedIds.filter((id) => id.startsWith('T-')).length;
  const bottomCount = selectedIds.filter((id) => id.startsWith('B-')).length;
  if (topCount === 10 && bottomCount === 10) return 'Full Set (10x10)';
  if (topCount > 0 && bottomCount > 0) return `Top ${topCount} & Bottom ${bottomCount}`;
  if (topCount > 0) return `Top ${topCount}`;
  return `Bottom ${bottomCount}`;
}

export function calculateGrillzPrice({
  selectedTeeth = [],
  metalId = '14ct-yellow',
  styleId = 'solid-classic',
  stoneId = 'none',
  moldKit = true,
  rushProduction = false,
}) {
  const count = selectedTeeth.length;
  const metal = METAL_OPTIONS.find((m) => m.id === metalId) || METAL_OPTIONS[3];
  const style = DESIGN_STYLES.find((s) => s.id === styleId) || DESIGN_STYLES[0];
  const stone =
    style.supportsStones
      ? STONE_OPTIONS.find((st) => st.id === stoneId) || STONE_OPTIONS[0]
      : STONE_OPTIONS[0];

  const metalCost = Math.round(count * BASE_PER_TOOTH_GBP * metal.multiplier);
  const styleCost = count * style.perToothAddon;
  const stoneCost = count * stone.perToothAddon;
  const moldKitCost = moldKit ? MOLD_KIT_PRICE_GBP : 0;
  const rushCost = rushProduction ? RUSH_PRODUCTION_PRICE_GBP : 0;
  const totalPrice = metalCost + styleCost + stoneCost + moldKitCost + rushCost;

  let leadTime = '10–14 Business Days';
  if (style.id === 'iced-out' || stone.id !== 'none') {
    leadTime = '14–21 Business Days';
  }
  if (rushProduction) {
    leadTime = '5–7 Business Days (Priority Rush)';
  }

  return {
    toothCount: count,
    metal,
    style,
    stone,
    metalCost,
    styleCost,
    stoneCost,
    moldKitCost,
    rushCost,
    totalPrice,
    leadTime,
  };
}

const FEATURED_GRILLZ_SETS = [
  {
    id: 'classic-six',
    name: 'The Classic Six',
    tag: 'Solid',
    image: '/grillzsets/set-01.png',
    teeth: ['T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3'],
    metalId: '18ct-yellow',
    styleId: 'solid-classic',
    stoneId: 'none',
  },
  {
    id: 'iced-six',
    name: 'Iced Six',
    tag: 'Iced',
    image: '/grillzsets/set-02.png',
    teeth: ['T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3'],
    metalId: '18ct-white',
    styleId: 'iced-out',
    stoneId: 'lab-diamond',
  },
  {
    id: 'gold-drip',
    name: 'Gold Drip',
    tag: 'Carved',
    image: '/grillzsets/set-03.png',
    teeth: ['T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3'],
    metalId: '18ct-yellow',
    styleId: 'deep-cut',
    stoneId: 'none',
  },
  {
    id: 'pink-petals',
    name: 'Pink Petals',
    tag: 'Iced',
    image: '/grillzsets/set-04.png',
    teeth: ['T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3'],
    metalId: '18ct-white',
    styleId: 'iced-out',
    stoneId: 'natural-diamond',
  },
  {
    id: 'full-ice',
    name: 'Full Ice 6x6',
    tag: 'Iced',
    image: '/grillzsets/set-05.png',
    teeth: [
      'T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3',
      'B-R3', 'B-R2', 'B-R1', 'B-L1', 'B-L2', 'B-L3',
    ],
    metalId: '18ct-white',
    styleId: 'iced-out',
    stoneId: 'moissanite',
  },
  {
    id: 'iced-fangs',
    name: 'Iced Fangs',
    tag: 'Fangs',
    image: '/grillzsets/set-06.png',
    teeth: ['T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3'],
    metalId: '18ct-white',
    styleId: 'solid-classic',
    stoneId: 'moissanite',
  },
  {
    id: 'centre-stones',
    name: 'Centre Stones',
    tag: 'Iced',
    image: '/grillzsets/set-07.png',
    teeth: ['T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3'],
    metalId: '18ct-white',
    styleId: 'iced-out',
    stoneId: 'natural-diamond',
  },
  {
    id: 'hammered-six',
    name: 'Nugget Carved Six',
    tag: 'Carved',
    image: '/grillzsets/set-08.png',
    teeth: ['T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3'],
    metalId: '18ct-yellow',
    styleId: 'diamond-cut',
    stoneId: 'none',
  },
  {
    id: 'rose-full-ice',
    name: 'Rose Full Ice',
    tag: 'Iced',
    image: '/grillzsets/set-09.png',
    teeth: [
      'T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3',
      'B-R3', 'B-R2', 'B-R1', 'B-L1', 'B-L2', 'B-L3',
    ],
    metalId: '18ct-rose',
    styleId: 'iced-out',
    stoneId: 'lab-diamond',
  },
];

const EXTRA_SET_TAGS = ['Solid', 'Carved', 'Iced', 'Windows', 'Fangs'];

const EXTRA_GRILLZ_SETS = Array.from({ length: 39 }, (_, idx) => {
  const num = idx + 11; // set-11..set-49
  const padded = String(num).padStart(2, '0');
  const tag = EXTRA_SET_TAGS[idx % EXTRA_SET_TAGS.length];
  return {
    id: `signature-set-${padded}`,
    name: `22K Custom #${num}`,
    tag,
    image: `/grillzsets/set-${padded}.png`,
    teeth: ['T-R3', 'T-R2', 'T-R1', 'T-L1', 'T-L2', 'T-L3'],
    metalId: idx % 3 === 0 ? '18ct-yellow' : idx % 3 === 1 ? '18ct-white' : '18ct-rose',
    styleId: tag === 'Iced' ? 'iced-out' : tag === 'Windows' ? 'open-face' : tag === 'Carved' ? 'diamond-cut' : 'solid-classic',
    stoneId: tag === 'Iced' ? 'moissanite' : 'none',
  };
});

export const GRILLZ_SETS = [...FEATURED_GRILLZ_SETS, ...EXTRA_GRILLZ_SETS];
