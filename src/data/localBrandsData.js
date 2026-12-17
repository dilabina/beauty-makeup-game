export const LOCAL_BRANDS = [
  { id: 'all', name: 'Semua Brand' },
  { id: 'Wardah', name: 'Wardah' },
  { id: 'Emina', name: 'Emina' },
  { id: 'Somethinc', name: 'Somethinc' },
  { id: 'Azarine', name: 'Azarine' },
  { id: "N'PURE", name: "N'PURE" },
  { id: 'Hanasui', name: 'Hanasui' },
  { id: 'Make Over', name: 'Make Over' },
  { id: 'ESQA', name: 'ESQA' },
  { id: 'Skintific', name: 'Skintific' },
  { id: 'True to Skin', name: 'True to Skin' },
  { id: 'G2G', name: 'G2G (Glad2Glow)' }
];

export const PRODUCT_CATEGORIES = [
  { id: 'all', name: 'Semua Kategori' },
  { id: 'Lips', name: 'Lips 💄' },
  { id: 'Face', name: 'Complexion & Face 🧴' },
  { id: 'Eyes', name: 'Eyes & Brows 👁️' },
  { id: 'Cheeks', name: 'Blush & Glow 🌸' },
  { id: 'Skincare', name: 'Skin Prep & Sunscreen 💧' }
];

export const LOCAL_PRODUCTS = [
  // 1. WARDAH
  {
    id: 'wrd_01',
    brand: 'Wardah',
    name: 'Colorfit Velvet Matte Lip Mousse',
    category: 'Lips',
    shades: [
      { name: '01 Brown Dreamer', hex: '#b56d5f' },
      { name: '03 Rose Ballerina', hex: '#d96c7d' },
      { name: '08 Brown Creator', hex: '#935043' }
    ],
    price: 'Rp 75.000',
    bpom: 'NA18191305489',
    rating: 4.8,
    description: 'Lip mousse bertekstur powdery velvet lembut dengan hasil akhir matte powdery tanpa membuat garis bibir kering. Nyaman dan ringan sepanjang hari.',
    studioMapping: { type: 'lipstick', id: 'lip_nude_peach' },
    iconType: 'lip_mousse',
    accentColor: '#d96c7d'
  },
  {
    id: 'wrd_02',
    brand: 'Wardah',
    name: 'Lightening Liquid Concealer',
    category: 'Face',
    shades: [
      { name: '01 Light', hex: '#fbe9db' },
      { name: '02 Beige', hex: '#efcdb3' }
    ],
    price: 'Rp 45.000',
    bpom: 'NA18200300120',
    rating: 4.7,
    description: 'Concealer dengan medium-to-high coverage yang mencerahkan area bawah mata dan menyamarkan bekas jerawat berkat kandungan Micronized Bright Pigment.',
    studioMapping: { type: 'concealer', id: 'cnc_neutral_light' },
    iconType: 'concealer',
    accentColor: '#3bb9b5'
  },
  {
    id: 'wrd_03',
    brand: 'Wardah',
    name: 'Everyday Cheek & Lip Tint',
    category: 'Cheeks',
    shades: [
      { name: '01 Red, Set, Glow!', hex: '#cf2b44' },
      { name: '02 My Baerry', hex: '#c03862' },
      { name: '03 Pink On Point', hex: '#e85d75' }
    ],
    price: 'Rp 47.000',
    bpom: 'NA18181201538',
    rating: 4.6,
    description: 'Formula tint ringan beraroma manis buah yang menyegarkan dengan 7 natural essences untuk melembapkan bibir dan memberi rona alami pipi.',
    studioMapping: { type: 'blush', id: 'bl_baby_pink' },
    iconType: 'liptint',
    accentColor: '#e85d75'
  },

  // 2. EMINA
  {
    id: 'emn_01',
    brand: 'Emina',
    name: 'Glossy Stain Lip Tint',
    category: 'Lips',
    shades: [
      { name: '01 Autumn Bell', hex: '#c7534c' },
      { name: '02 Apple Caramel', hex: '#b23b3b' },
      { name: '04 Peach Sprinkles', hex: '#df7464' }
    ],
    price: 'Rp 49.000',
    bpom: 'NA18201300067',
    rating: 4.9,
    description: 'Lip tint dengan kilau glossy yang segar dan tidak lengket. Dilengkapi avocado oil untuk bibir lembap kenyal ala glass lips Korea.',
    studioMapping: { type: 'lipstick', id: 'lip_rose_gloss' },
    iconType: 'gloss',
    accentColor: '#ff9090'
  },
  {
    id: 'emn_02',
    brand: 'Emina',
    name: 'Cheek Lit Pressed Blush',
    category: 'Cheeks',
    shades: [
      { name: 'Cherry Blossoms', hex: '#fca1b3' },
      { name: 'Cotton Candy', hex: '#ff869a' },
      { name: 'Sugarsweet', hex: '#f78361' }
    ],
    price: 'Rp 40.000',
    bpom: 'NA18171207122',
    rating: 4.8,
    description: 'Blush on tabur padat dengan pigmentasi halus dan mudah di-blend untuk rona pipi ceria remaja dan hasil yang fresh natural.',
    studioMapping: { type: 'blush', id: 'bl_peach_coral' },
    iconType: 'compact',
    accentColor: '#ff869a'
  },

  // 3. SOMETHINC
  {
    id: 'smt_01',
    brand: 'Somethinc',
    name: 'Copy Paste Breathable Mesh Cushion SPF 33 PA++',
    category: 'Face',
    shades: [
      { name: 'Perle (Fair)', hex: '#fff1e5' },
      { name: 'Bijoux (Light)', hex: '#fbe0ca' },
      { name: 'Buttercup (Warm)', hex: '#f0caa7' }
    ],
    price: 'Rp 185.000',
    bpom: 'NA18210300455',
    rating: 4.9,
    description: 'Cushion mesh lokal pertama yang breathable dengan formula non-comedogenic bersertifikat. Hasil akhir dewy healthy skin yang tahan sepanjang hari.',
    studioMapping: { type: 'foundation', id: 'fnd_ivory_velvet' },
    iconType: 'cushion',
    accentColor: '#9358a8'
  },
  {
    id: 'smt_02',
    brand: 'Somethinc',
    name: 'Checkmatte Transferproof Lipstick',
    category: 'Lips',
    shades: [
      { name: '04 Solo', hex: '#b85449' },
      { name: '08 Halo', hex: '#d16a75' },
      { name: '12 Bishop', hex: '#9e3f3b' }
    ],
    price: 'Rp 109.000',
    bpom: 'NA18231301019',
    rating: 4.8,
    description: 'Lipstik matte tahan 16 jam dengan formula ColorGrip Technology yang transferproof tanpa rasa berat atau membuat bibir retak.',
    studioMapping: { type: 'lipstick', id: 'lip_caramel_nude' },
    iconType: 'lipstick',
    accentColor: '#7b3f94'
  },
  {
    id: 'smt_03',
    brand: 'Somethinc',
    name: 'Tipsy Lash Lift Mascara',
    category: 'Eyes',
    shades: [
      { name: 'Jet Black Intense', hex: '#121212' }
    ],
    price: 'Rp 119.000',
    bpom: 'NA18221204899',
    rating: 4.9,
    description: 'Maskara waterproof dengan efek lash lift seketika, menahan kelentikan hingga 24 jam dengan formula anti smudge.',
    studioMapping: { type: 'mascara', id: 'volume_doll' },
    iconType: 'mascara',
    accentColor: '#2b2353'
  },

  // 4. AZARINE
  {
    id: 'azr_01',
    brand: 'Azarine',
    name: 'Hydrasoothe Sunscreen Gel SPF 45 PA++++',
    category: 'Skincare',
    shades: [{ name: 'Translucent Invisible', hex: '#ffffff' }],
    price: 'Rp 65.000',
    bpom: 'NA18201700868',
    rating: 5.0,
    description: 'Tabir surya bertekstur gel air dingin yang sangat ringan, tanpa white cast, dan bebas alkohol. Makeup primer ideal untuk kulit rentan berjerawat.',
    studioMapping: { type: 'foundation', id: 'fnd_porcelain_dewy' },
    iconType: 'sunscreen',
    accentColor: '#ffb300'
  },
  {
    id: 'azr_02',
    brand: 'Azarine',
    name: 'Tinted Lippie Cake x Red Velvet',
    category: 'Lips',
    shades: [
      { name: 'Cream Puff', hex: '#d46e63' },
      { name: 'Choco Biscuit', hex: '#ad5c4b' },
      { name: 'Strawberry Glaze', hex: '#df3c5a' }
    ],
    price: 'Rp 55.000',
    bpom: 'NA18221300980',
    rating: 4.7,
    description: 'Lip tint beraroma kue manis dengan minyak biji bunga matahari dan vitamin E, memberi stain intens yang tahan lama.',
    studioMapping: { type: 'lipstick', id: 'lip_korean_ombre' },
    iconType: 'liptint',
    accentColor: '#e0405b'
  },

  // 5. N'PURE
  {
    id: 'npr_01',
    brand: "N'PURE",
    name: 'Centella Asiatica Face Toner (Cica Leaf)',
    category: 'Skincare',
    shades: [{ name: 'Real Cica Leaf Infusion', hex: '#e8f5e9' }],
    price: 'Rp 100.000',
    bpom: 'NA18191233406',
    rating: 4.8,
    description: 'Toner hidrasi legendaris dengan daun Cica asli di dalamnya. Menenangkan kemerahan wajah, menghaluskan tekstur kulit sebelum makeup.',
    studioMapping: { type: 'foundation', id: 'fnd_porcelain_dewy' },
    iconType: 'toner',
    accentColor: '#43a047'
  },
  {
    id: 'npr_02',
    brand: "N'PURE",
    name: 'Matte Fit Powder Foundation Cica Series',
    category: 'Face',
    shades: [
      { name: 'Light Buttercream', hex: '#fae5d3' },
      { name: 'Natural Sand', hex: '#ecc7a7' }
    ],
    price: 'Rp 115.000',
    bpom: 'NA18221203498',
    rating: 4.7,
    description: 'Bedak foundation padat dengan ekstrak Centella Asiatica untuk mengontrol kilap minyak tanpa memicu komedo.',
    studioMapping: { type: 'foundation', id: 'fnd_beige_satin' },
    iconType: 'compact',
    accentColor: '#2e7d32'
  },

  // 6. HANASUI
  {
    id: 'hns_01',
    brand: 'Hanasui',
    name: 'Mattedorable Lip Cream Boba Edition',
    category: 'Lips',
    shades: [
      { name: '01 Forest Berry', hex: '#872b38' },
      { name: '02 Brown Sugar', hex: '#9d5843' },
      { name: '03 Salted Caramel', hex: '#ba6e59' }
    ],
    price: 'Rp 30.000',
    bpom: 'NA18211300984',
    rating: 4.8,
    description: 'Lip cream velvet beraroma boba manis dengan tekstur ringan dan transferproof. Best seller kecintaan jutaan beauty enthusiast Indonesia.',
    studioMapping: { type: 'lipstick', id: 'lip_plum_wine' },
    iconType: 'lip_cream',
    accentColor: '#9d5843'
  },
  {
    id: 'hns_02',
    brand: 'Hanasui',
    name: 'Fix & Glow Setting Spray 60ml',
    category: 'Face',
    shades: [{ name: 'Glow Mist Dewy', hex: '#ffffff' }],
    price: 'Rp 28.000',
    bpom: 'NA18211202877',
    rating: 4.7,
    description: 'Setting spray 3-in-1 sebagai primer, setter, dan mist hidrasi dengan phytessence peach blossom untuk kilau kulit sehat bercahaya.',
    studioMapping: { type: 'highlighter', id: 'hl_champagne' },
    iconType: 'mist',
    accentColor: '#e9809c'
  },

  // 7. MAKE OVER
  {
    id: 'mko_01',
    brand: 'Make Over',
    name: 'Powerstay Transferproof Matte Lip Cream',
    category: 'Lips',
    shades: [
      { name: 'B01 No.1', hex: '#aa4d4d' },
      { name: 'B04 Fearless', hex: '#bf3340' },
      { name: 'B12 Fired Up', hex: '#771822' }
    ],
    price: 'Rp 135.000',
    bpom: 'NA18181302821',
    rating: 4.9,
    description: 'Lip cream standar profesional makeup artist dengan daya tahan hingga 14 jam. Tidak transfer ke gelas maupun masker.',
    studioMapping: { type: 'lipstick', id: 'lip_cherry_red' },
    iconType: 'lip_cream',
    accentColor: '#1a1a1a'
  },
  {
    id: 'mko_02',
    brand: 'Make Over',
    name: 'Hyperblack Superstay Eyeliner Pen',
    category: 'Eyes',
    shades: [{ name: 'Hyper Black Intense', hex: '#0a0a0a' }],
    price: 'Rp 129.000',
    bpom: 'NA18141205312',
    rating: 4.9,
    description: 'Eyeliner pen dengan ujung aplikator presisi tipis dan tinta hitam pekat intens. Sangat presisi untuk membuat winged cat eye tajam.',
    studioMapping: { type: 'eyeliner', id: 'classic_wing' },
    iconType: 'eyeliner',
    accentColor: '#222222'
  },

  // 8. ESQA
  {
    id: 'esq_01',
    brand: 'ESQA',
    name: 'Goddess Eyeshadow Palette (Peach & Bronze)',
    category: 'Eyes',
    shades: [
      { name: 'Peach Shimmer', hex: '#f79f8b' },
      { name: 'Bronze Gold', hex: '#c69255' },
      { name: 'Matte Latte', hex: '#9a6b52' }
    ],
    price: 'Rp 195.000',
    bpom: 'NA18201201550',
    rating: 5.0,
    description: 'Palet eyeshadow mewah 9 warna vegan lokal dengan formulasi mentega ultra-pigmented. Shimmer berkilau tinggi dan matte mudah dibaurkan.',
    studioMapping: { type: 'eyeshadow', id: 'sunset_peach' },
    iconType: 'palette',
    accentColor: '#cda250'
  },
  {
    id: 'esq_02',
    brand: 'ESQA',
    name: 'Radiant Cushion Blush',
    category: 'Cheeks',
    shades: [
      { name: 'Capri (Soft Pink)', hex: '#fba7b7' },
      { name: 'Santorini (Peach Coral)', hex: '#fa8d71' }
    ],
    price: 'Rp 150.000',
    bpom: 'NA18191232811',
    rating: 4.8,
    description: 'Cushion blush cair yang menyatu lembut dengan kulit wajah, menghasilkan rona pipi dewy bercahaya seperti menyala dari dalam.',
    studioMapping: { type: 'blush', id: 'bl_baby_pink' },
    iconType: 'cushion_blush',
    accentColor: '#e098a8'
  },

  // 9. SKINTIFIC
  {
    id: 'skn_01',
    brand: 'Skintific',
    name: 'Cover All Perfect Cushion SPF 35 PA++++',
    category: 'Face',
    shades: [
      { name: '01 Vanilla', hex: '#fff4eb' },
      { name: '02 Ivory', hex: '#fbe2cd' },
      { name: '03 Petal', hex: '#f5d3b6' },
      { name: '04 Beige', hex: '#eabf9b' }
    ],
    price: 'Rp 169.000',
    bpom: 'NA11220300028',
    rating: 4.9,
    description: 'Cushion viral dengan teknologi Raincoat Protective Film yang tahan air dan minyak 12 jam, diperkaya 5X Ceramide, Centella, dan Hyaluronic Acid.',
    studioMapping: { type: 'foundation', id: 'fnd_ivory_velvet' },
    iconType: 'cushion',
    accentColor: '#4ea1d3'
  },
  {
    id: 'skn_02',
    brand: 'Skintific',
    name: 'All Day Perfect Serum Setting Spray',
    category: 'Face',
    shades: [{ name: 'Matte Lock Fine Mist', hex: '#ffffff' }],
    price: 'Rp 99.000',
    bpom: 'NA11231200451',
    rating: 4.8,
    description: 'Micro-mist spray yang mengunci makeup hingga 16 jam tanpa membuat wajah kering berkat kandungan Ectoin dan squalane alami.',
    studioMapping: { type: 'highlighter', id: 'hl_champagne' },
    iconType: 'mist',
    accentColor: '#2b7ba8'
  },

  // 10. TRUE TO SKIN
  {
    id: 'tts_01',
    brand: 'True to Skin',
    name: 'Juicy Glass Lip Tint',
    category: 'Lips',
    shades: [
      { name: 'Berry Sweet', hex: '#bd3357' },
      { name: 'Peachy Glow', hex: '#df7262' },
      { name: 'Plum Wine', hex: '#8c2642' }
    ],
    price: 'Rp 79.000',
    bpom: 'NA18221301452',
    rating: 4.8,
    description: 'Lip tint dengan sensasi juicy berkilau seperti jelly buah. Diperkaya Jojoba Oil dan Vitamin E untuk bibir lembap dan plumpy.',
    studioMapping: { type: 'lipstick', id: 'lip_rose_gloss' },
    iconType: 'gloss',
    accentColor: '#e85c88'
  },
  {
    id: 'tts_02',
    brand: 'True to Skin',
    name: 'Eyes On You Liquid Eyeshadow Glitter',
    category: 'Eyes',
    shades: [
      { name: 'Stardust Gold', hex: '#e4c47f' },
      { name: 'Rose Diamond', hex: '#f0b5be' }
    ],
    price: 'Rp 85.000',
    bpom: 'NA18221204123',
    rating: 4.9,
    description: 'Liquid eyeshadow glitter tahan lama dengan partikel shimmer halus memukau yang tidak rontok di pipi.',
    studioMapping: { type: 'eyeshadow', id: 'rose_gold' },
    iconType: 'liquid_shadow',
    accentColor: '#d69e43'
  },

  // 11. G2G (Glad2Glow)
  {
    id: 'g2g_01',
    brand: 'G2G',
    name: 'Pomegranate 10% Niacinamide Power Brightening Moisturizer',
    category: 'Skincare',
    shades: [{ name: 'Pink Gel Hydration', hex: '#fce4ec' }],
    price: 'Rp 45.000',
    bpom: 'NA11230100186',
    rating: 4.8,
    description: 'Pelembap bertekstur gel ringan dengan ekstrak Delima dan 10% Niacinamide untuk mencerahkan kulit kusam sebelum memakai riasan.',
    studioMapping: { type: 'foundation', id: 'fnd_porcelain_dewy' },
    iconType: 'moisturizer',
    accentColor: '#e91e63'
  },
  {
    id: 'g2g_02',
    brand: 'G2G',
    name: 'Perfect Cover BB Air Cushion',
    category: 'Face',
    shades: [
      { name: '01 Vanilla Cream', hex: '#fff0e1' },
      { name: '02 Praline', hex: '#f3d1b3' }
    ],
    price: 'Rp 89.000',
    bpom: 'NA11230300155',
    rating: 4.7,
    description: 'Cushion ringan harian dengan coverage medium yang menyamarkan noda kemerahan seketika, memberi hasil akhir semi-matte fresh.',
    studioMapping: { type: 'foundation', id: 'fnd_beige_satin' },
    iconType: 'cushion',
    accentColor: '#d81b60'
  }
];
