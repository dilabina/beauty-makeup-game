export const MAKEUP_CATEGORIES = [
  { id: 'foundation', name: 'Foundation', icon: '🧴', description: 'Base complexion & coverage' },
  { id: 'concealer', name: 'Concealer', icon: '🪄', description: 'Brighten & conceal spots' },
  { id: 'eyebrows', name: 'Alis (Brows)', icon: '✏️', description: 'Frame your facial expression' },
  { id: 'eyeshadow', name: 'Eyeshadow', icon: '🎨', description: 'Lids blending & glitter' },
  { id: 'eyeliner', name: 'Eyeliner', icon: '🖊️', description: 'Define the eyes with precision' },
  { id: 'mascara', name: 'Maskara', icon: '👁️', description: 'Curled & voluminous lashes' },
  { id: 'blush', name: 'Blush On', icon: '🌸', description: 'Fresh cheek glow & warmth' },
  { id: 'highlighter', name: 'Highlighter', icon: '✨', description: 'Strobing glow on high points' },
  { id: 'lipstick', name: 'Lipstick', icon: '💄', description: 'Lip tint, matte, & ombre glaze' },
  { id: 'hair', name: 'Rambut', icon: '💇', description: 'Gaya & warna rambut' },
  { id: 'accessories', name: 'Aksesoris', icon: '💎', description: 'Anting & jepit rambut' }
];

export const FOUNDATION_OPTIONS = [
  { id: 'none', name: 'Bare Skin (Tanpa Foundation)', hex: 'transparent', finish: 'None' },
  { id: 'fnd_porcelain_dewy', name: 'Porcelain Dewy Glow', hex: '#fff2e8', finish: 'Dewy', opacity: 0.8 },
  { id: 'fnd_ivory_velvet', name: 'Light Ivory Velvet Matte', hex: '#fde5d4', finish: 'Matte', opacity: 0.85 },
  { id: 'fnd_beige_satin', name: 'Warm Beige Satin Natural', hex: '#f7d6be', finish: 'Satin', opacity: 0.85 },
  { id: 'fnd_honey_glow', name: 'Honey Beige Radiant Glow', hex: '#ebc29c', finish: 'Dewy', opacity: 0.85 },
  { id: 'fnd_tan_matte', name: 'Golden Tan Flawless Matte', hex: '#dba37b', finish: 'Matte', opacity: 0.88 },
  { id: 'fnd_bronze_glow', name: 'Deep Bronze Sunlit Glow', hex: '#b8754e', finish: 'Dewy', opacity: 0.88 }
];

export const CONCEALER_OPTIONS = [
  { id: 'none', name: 'Tanpa Concealer', hex: 'transparent' },
  { id: 'cnc_bright_fair', name: 'Bright Fair (Under-Eye Pop)', hex: '#fff6ef', opacity: 0.75 },
  { id: 'cnc_neutral_light', name: 'Neutral Light Concealer', hex: '#fde9dc', opacity: 0.75 },
  { id: 'cnc_warm_medium', name: 'Warm Medium Concealer', hex: '#f1cfb5', opacity: 0.75 },
  { id: 'cnc_honey_tan', name: 'Honey Tan Concealer', hex: '#e2b38e', opacity: 0.75 }
];

export const EYEBROW_SHAPES = [
  { id: 'straight_korean', name: 'Korean Soft Straight', pathType: 'straight' },
  { id: 'soft_arch', name: 'Soft Natural Arch', pathType: 'soft_arch' },
  { id: 'high_arch', name: 'Defined High Arch', pathType: 'high_arch' },
  { id: 'feathered', name: 'Feathery Fluffy Brows', pathType: 'feathered' }
];

export const EYEBROW_COLORS = [
  { id: 'eb_black', name: 'Natural Charcoal', hex: '#242120' },
  { id: 'eb_dark_brown', name: 'Dark Espresso Brown', hex: '#3d2b22' },
  { id: 'eb_ash_brown', name: 'Ash Brown', hex: '#5a4941' },
  { id: 'eb_caramel', name: 'Soft Caramel', hex: '#7a5a43' }
];

export const EYESHADOW_PALETTES = [
  { id: 'none', name: 'Tanpa Eyeshadow', baseHex: 'transparent', shimmerHex: 'transparent', creaseHex: 'transparent' },
  { id: 'rose_gold', name: 'Sweet Rose Champagne', baseHex: '#f4b8be', shimmerHex: '#ffd5db', creaseHex: '#c76e7b', tag: 'Romantis' },
  { id: 'sunset_peach', name: 'Sunset Coral Peach', baseHex: '#f8a98b', shimmerHex: '#fed3b8', creaseHex: '#d8654c', tag: 'Fresh' },
  { id: 'warm_nude', name: 'Warm Earthy Latte', baseHex: '#d5b399', shimmerHex: '#ecd7c3', creaseHex: '#8b5e3c', tag: 'Natural' },
  { id: 'smokey_noir', name: 'Smokey Glam Noir', baseHex: '#736b69', shimmerHex: '#a8a2a0', creaseHex: '#2b2626', tag: 'Party' },
  { id: 'lilac_fairy', name: 'Lilac Shimmer Dream', baseHex: '#cbb3d8', shimmerHex: '#eed8fa', creaseHex: '#7e5399', tag: 'Cute' },
  { id: 'golden_goddess', name: 'Golden Hour Shimmer', baseHex: '#e1be72', shimmerHex: '#fff0a8', creaseHex: '#946c1a', tag: 'Glam' }
];

export const EYELINER_STYLES = [
  { id: 'none', name: 'Tanpa Eyeliner', style: 'none' },
  { id: 'subtle_tight', name: 'Natural Tightline', style: 'subtle', strokeWidth: 1.5, wing: 0 },
  { id: 'puppy_korean', name: 'Korean Puppy Eyeliner', style: 'puppy', strokeWidth: 2, wing: 2 },
  { id: 'classic_wing', name: 'Classic Winged Cat Eye', style: 'winged', strokeWidth: 2.5, wing: 6 },
  { id: 'dramatic_siren', name: 'Dramatic Siren Wing', style: 'siren', strokeWidth: 3.5, wing: 10 }
];

export const EYELINER_COLORS = [
  { id: 'el_black', name: 'Jet Black', hex: '#111111' },
  { id: 'el_dark_brown', name: 'Deep Espresso', hex: '#38251e' },
  { id: 'el_plum', name: 'Midnight Plum', hex: '#441d34' }
];

export const MASCARA_OPTIONS = [
  { id: 'none', name: 'Natural (Tanpa Maskara)', intensity: 0, length: 0 },
  { id: 'natural_flutter', name: 'Natural Flutter & Curl', intensity: 1, length: 3 },
  { id: 'volume_doll', name: 'Doll-Eye Volume Lash', intensity: 2, length: 5 },
  { id: 'glam_falsies', name: 'Mega Glam Dramatic Falsies', intensity: 3, length: 7 }
];

export const BLUSH_OPTIONS = [
  { id: 'none', name: 'Tanpa Blush', hex: 'transparent' },
  { id: 'bl_baby_pink', name: 'Baby Doll Pink', hex: '#ff8ca3', tag: 'Cute' },
  { id: 'bl_peach_coral', name: 'Juicy Coral Peach', hex: '#f78361', tag: 'Fresh' },
  { id: 'bl_dusty_rose', name: 'Dusty Petal Rose', hex: '#c96d7e', tag: 'Elegant' },
  { id: 'bl_terracotta', name: 'Warm Terracotta Sun', hex: '#d97457', tag: 'Sun-kissed' },
  { id: 'bl_mauve_berry', name: 'Mauve Berry Bloom', hex: '#b55a7e', tag: 'Glam' }
];

export const BLUSH_PLACEMENTS = [
  { id: 'apple', name: 'Pipi Imut (Apple of Cheeks)', icon: '🍎' },
  { id: 'sunkissed', name: 'Sun-kissed W-Shape (Hidung & Pipi)', icon: '☀️' },
  { id: 'draping', name: 'Draping Tulang Pipi (Lifting High)', icon: '✨' }
];

export const HIGHLIGHTER_OPTIONS = [
  { id: 'none', name: 'Tanpa Highlighter', hex: 'transparent' },
  { id: 'hl_champagne', name: 'Champagne Silk Glow', hex: '#fff3db', opacity: 0.65 },
  { id: 'hl_rose_gold', name: 'Rose Quartz Sheen', hex: '#ffe3e9', opacity: 0.65 },
  { id: 'hl_golden_bronze', name: 'Golden Hour Dazzle', hex: '#f8e09f', opacity: 0.7 },
  { id: 'hl_icy_fairy', name: 'Icy Holographic Sparkle', hex: '#f2f0ff', opacity: 0.7 }
];

export const LIPSTICK_OPTIONS = [
  { id: 'none', name: 'Natural Lips', hex: '#e89f9b', finish: 'Natural', ombre: false },
  { id: 'lip_nude_peach', name: 'Velvet Nude Peach', hex: '#d98275', finish: 'Matte', ombre: false, tag: 'Natural' },
  { id: 'lip_korean_ombre', name: 'K-Beauty Strawberry Ombre', hex: '#e63956', innerHex: '#a00e28', finish: 'Ombre', ombre: true, tag: 'Korean' },
  { id: 'lip_rose_gloss', name: 'Juicy Glaze Rosy Gloss', hex: '#e26d85', finish: 'Glossy', ombre: false, tag: 'Fresh' },
  { id: 'lip_cherry_red', name: 'Classic Hollywood Red', hex: '#ba1426', finish: 'Satin', ombre: false, tag: 'Party' },
  { id: 'lip_plum_wine', name: 'Velvet Plum Wine', hex: '#731934', finish: 'Matte', ombre: false, tag: 'Glam' },
  { id: 'lip_caramel_nude', name: 'Warm Caramel Macchiato', hex: '#af6d53', finish: 'Matte', ombre: false, tag: 'Graduation' },
  { id: 'lip_wedding_rose', name: 'Bridal Romantic Rose', hex: '#cc5a71', finish: 'Satin', ombre: false, tag: 'Wedding' }
];

export const ACCESSORIES_OPTIONS = {
  earrings: [
    { id: 'none', name: 'Tanpa Anting', type: 'none' },
    { id: 'ear_pearl', name: 'Classic Pearl Drops', type: 'pearl' },
    { id: 'ear_gold_hoops', name: 'Chic Gold Hoops', type: 'hoop' },
    { id: 'ear_crystal_studs', name: 'Sparkling Diamond Studs', type: 'stud' },
    { id: 'ear_chandelier', name: 'Royal Crystal Chandelier', type: 'chandelier' }
  ],
  hairAccessories: [
    { id: 'none', name: 'Tanpa Jepit Rambut', type: 'none' },
    { id: 'clip_pearl_pin', name: 'Aesthetic Pearl Pins', type: 'pearl_pin' },
    { id: 'clip_flower_blossom', name: 'Sakura Blossom Clip', type: 'flower' },
    { id: 'clip_pink_bow', name: 'Cute Pastel Pink Ribbon Bow', type: 'bow' },
    { id: 'clip_crystal_tiara', name: 'Princess Sparkle Tiara', type: 'tiara' }
  ]
};
