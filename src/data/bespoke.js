/**
 * 22 KARATS — Custom Engagement Rings, Wedding Bands & Earrings Configurator Data
 */

export const BESPOKE_CATEGORIES = [
  {
    id: 'engagement',
    label: 'Engagement Rings',
    subtitle: 'Solitaire, Halo & Three-Stone Bespoke Settings',
    previewImage: '/media/engagement-ring-hero.jpg',
    previewType: 'image',
    basePrice: 650,
  },
  {
    id: 'wedding',
    label: 'Wedding Bands',
    subtitle: 'Full Eternity, Half Eternity & Classic Court Bands',
    previewImage: '/22karats/756609845_17895985704557179_2477068089026735004_n.jpg',
    previewType: 'image',
    basePrice: 420,
  },
  {
    id: 'earrings',
    label: 'Custom Earrings',
    subtitle: 'Diamond Studs, Halo Studs & Huggie Hoops',
    previewImage: '/humpimages/855110226_122212664498455623_242799398852865322_n.jpg',
    previewType: 'image',
    basePrice: 350,
  },
];

export const BESPOKE_METALS = [
  {
    id: '9ct-white',
    label: '9ct White Gold',
    shortKarat: '9ct',
    shortTone: 'White Gold',
    multiplier: 1.05,
    swatch: 'linear-gradient(135deg, #ffffff 0%, #cfd4dc 55%, #f3f4f6 100%)',
  },
  {
    id: '9ct-yellow',
    label: '9ct Yellow Gold',
    shortKarat: '9ct',
    shortTone: 'Yellow Gold',
    multiplier: 1.0,
    swatch: 'linear-gradient(135deg, #f4df9a 0%, #cfa75e 55%, #e9c97b 100%)',
  },
  {
    id: '9ct-rose',
    label: '9ct Rose Gold',
    shortKarat: '9ct',
    shortTone: 'Rose Gold',
    multiplier: 1.02,
    swatch: 'linear-gradient(135deg, #f5c9b8 0%, #cc8b73 55%, #ecc1af 100%)',
  },
  {
    id: '14ct-white',
    label: '14ct White Gold',
    shortKarat: '14ct',
    shortTone: 'White Gold',
    multiplier: 1.4,
    swatch: 'linear-gradient(135deg, #ffffff 0%, #d4dae2 55%, #eef1f5 100%)',
  },
  {
    id: '14ct-yellow',
    label: '14ct Yellow Gold',
    shortKarat: '14ct',
    shortTone: 'Yellow Gold',
    multiplier: 1.35,
    swatch: 'linear-gradient(135deg, #f8e296 0%, #c9993c 55%, #f0cf73 100%)',
  },
  {
    id: '14ct-rose',
    label: '14ct Rose Gold',
    shortKarat: '14ct',
    shortTone: 'Rose Gold',
    multiplier: 1.38,
    swatch: 'linear-gradient(135deg, #f8cfc0 0%, #c98067 55%, #efb9a5 100%)',
  },
  {
    id: '18ct-white',
    label: '18ct White Gold',
    shortKarat: '18ct',
    shortTone: 'White Gold',
    multiplier: 1.75,
    swatch: 'linear-gradient(135deg, #ffffff 0%, #dce1e8 55%, #f5f7fa 100%)',
  },
  {
    id: '18ct-yellow',
    label: '18ct Yellow Gold',
    shortKarat: '18ct',
    shortTone: 'Yellow Gold',
    multiplier: 1.7,
    swatch: 'linear-gradient(135deg, #ffe98f 0%, #c9921e 55%, #f7d560 100%)',
  },
  {
    id: '18ct-rose',
    label: '18ct Rose Gold',
    shortKarat: '18ct',
    shortTone: 'Rose Gold',
    multiplier: 1.72,
    swatch: 'linear-gradient(135deg, #fbd4c5 0%, #c7775c 55%, #f1bda9 100%)',
  },
  {
    id: 'platinum-950',
    label: 'Platinum 950',
    shortKarat: 'PT950',
    shortTone: 'Platinum',
    multiplier: 1.9,
    swatch: 'linear-gradient(135deg, #ffffff 0%, #c9d1db 55%, #eef2f6 100%)',
  },
];

export const BESPOKE_STYLES = {
  engagement: [
    { id: 'solitaire', label: 'Classic Solitaire', subtitle: '4-Prong or 6-Prong Cathedral', addon: 0 },
    { id: 'hidden-halo', label: 'Hidden Halo', subtitle: 'Pavé Gallery Under Basket', addon: 220 },
    { id: 'three-stone', label: 'Three-Stone (Pear / Baguette)', subtitle: 'Centre Stone with Matched Side Stones', addon: 380 },
    { id: 'full-halo', label: 'Micro-Pavé Halo', subtitle: 'Halo & Split/Pavé Band', addon: 340 },
    { id: 'bezel', label: 'Modern Bezel Set', subtitle: 'Sleek Flush Protective Setting', addon: 160 },
  ],
  wedding: [
    { id: 'classic-court', label: 'Classic Comfort Court', subtitle: 'Mirror-Polished Precious Metal', addon: 0 },
    { id: 'half-eternity', label: 'Half Eternity Pavé', subtitle: 'Diamonds Across Top Half', addon: 550 },
    { id: 'full-eternity', label: 'Full Circle Eternity', subtitle: '360° Round Brilliant Diamonds', addon: 1150 },
    { id: 'baguette-round', label: 'Alternating Baguette & Round', subtitle: 'Art-Deco Channel/Shared Prong', addon: 950 },
    { id: 'flat-bevel', label: 'Flat Bevelled Band', subtitle: 'Contemporary Brushed or Polish Edge', addon: 90 },
  ],
  earrings: [
    { id: 'solitaire-studs', label: 'Diamond Solitaire Studs', subtitle: '4-Prong Martini or Basket', addon: 0 },
    { id: 'halo-studs', label: 'Micro-Pavé Halo Studs', subtitle: 'Centre Stone Framed by Pavé', addon: 290 },
    { id: 'huggie-hoops', label: 'Diamond Huggie Hoops', subtitle: 'Hinged Click-Clasp Pavé Hoops', addon: 360 },
    { id: 'drop-earrings', label: 'Bespoke Drop / Dangle', subtitle: 'Articulated Diamond Drops', addon: 480 },
  ],
};

export const STONE_CUTS = [
  { id: 'round', label: 'Round', addon: 0 },
  { id: 'princess', label: 'Princess', addon: 90 },
  { id: 'cushion', label: 'Cushion', addon: 110 },
  { id: 'oval', label: 'Oval', addon: 120 },
  { id: 'pear', label: 'Pear', addon: 130 },
  { id: 'emerald', label: 'Emerald', addon: 140 },
  { id: 'marquise', label: 'Marquise', addon: 150 },
];

export const CARAT_OPTIONS = {
  engagement: [
    { id: '0.50ct', label: '0.50 ct', addon: 0 },
    { id: '1.00ct', label: '1.00 ct', addon: 650 },
    { id: '1.50ct', label: '1.50 ct', addon: 1250 },
    { id: '2.00ct', label: '2.00 ct', addon: 1950 },
    { id: '3.00ct', label: '3.00 ct+', addon: 3200 },
  ],
  wedding: [
    { id: '2mm', label: '2.0 mm Slim', addon: 0 },
    { id: '3mm', label: '3.0 mm Classic', addon: 140 },
    { id: '4mm', label: '4.0 mm Medium', addon: 280 },
    { id: '5mm', label: '5.0 mm Statement', addon: 450 },
    { id: '6mm', label: '6.0 mm Bold', addon: 620 },
  ],
  earrings: [
    { id: '0.50ctw', label: '0.50 ctw (Pair)', addon: 0 },
    { id: '1.00ctw', label: '1.00 ctw (Pair)', addon: 520 },
    { id: '1.50ctw', label: '1.50 ctw (Pair)', addon: 980 },
    { id: '2.00ctw', label: '2.00 ctw (Pair)', addon: 1650 },
  ],
};

export const BESPOKE_STONE_TYPES = [
  { id: 'moissanite', label: 'VVS Moissanite (D-E)', multiplier: 0.45 },
  { id: 'lab-diamond', label: 'IGI Lab-Grown Diamond (VVS/VS)', multiplier: 1.0 },
  { id: 'natural-diamond', label: 'GIA Natural Diamond (VVS/VS)', multiplier: 2.35 },
];

export const UK_RING_SIZES = [
  'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W',
];

export function calculateBespokePrice({
  categoryId = 'engagement',
  metalId = '18ct-yellow',
  styleId = 'solitaire',
  cutId = 'oval',
  caratId = '1.00ct',
  stoneTypeId = 'lab-diamond',
}) {
  const category = BESPOKE_CATEGORIES.find((c) => c.id === categoryId) || BESPOKE_CATEGORIES[0];
  const metal = BESPOKE_METALS.find((m) => m.id === metalId) || BESPOKE_METALS[6];
  const styleList = BESPOKE_STYLES[category.id] || BESPOKE_STYLES.engagement;
  const style = styleList.find((s) => s.id === styleId) || styleList[0];
  const cut = STONE_CUTS.find((c) => c.id === cutId) || STONE_CUTS[0];
  const caratList = CARAT_OPTIONS[category.id] || CARAT_OPTIONS.engagement;
  const carat = caratList.find((c) => c.id === caratId) || caratList[0];
  const stoneType = BESPOKE_STONE_TYPES.find((t) => t.id === stoneTypeId) || BESPOKE_STONE_TYPES[1];

  const metalBase = Math.round(category.basePrice * metal.multiplier);
  const styleCost = style.addon;
  const stoneCost =
    category.id === 'wedding' && style.id === 'classic-court'
      ? carat.addon
      : Math.round((carat.addon + (category.id !== 'wedding' ? cut.addon : 0)) * stoneType.multiplier);

  const totalPrice = metalBase + styleCost + stoneCost;

  return {
    category,
    metal,
    style,
    cut,
    carat,
    stoneType,
    metalBase,
    styleCost,
    stoneCost,
    totalPrice,
    leadTime: '14–21 Business Days (Handcrafted in Birmingham)',
  };
}
