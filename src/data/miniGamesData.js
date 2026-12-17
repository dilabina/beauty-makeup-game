// Mini Games Data & Logic
export const MINI_GAMES_LIST = [
  {
    id: 'color_match',
    title: 'Color Matching',
    subtitle: 'Cocokkan warna swatch makeup target dengan akurasi tinggi',
    icon: '🎨',
    badge: 'Reflex & Eye',
    reward: 'Hingga 120 Koin',
    difficulty: 'Mudah - Sedang',
    gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)'
  },
  {
    id: 'guess_product',
    title: 'Guess The Product',
    subtitle: 'Tebak nama dan fungsi produk makeup dari siluet & petunjuk misteri',
    icon: '🔍',
    badge: 'Tebak Cepat',
    reward: 'Hingga 150 Koin',
    difficulty: 'Sedang',
    gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)'
  },
  {
    id: 'beauty_quiz',
    title: 'Makeup Quiz Master',
    subtitle: 'Uji wawasan kecantikan, skincare, dan teknik makeup profesional',
    icon: '💡',
    badge: 'Kuis Edukasi',
    reward: 'Hingga 200 Koin',
    difficulty: 'Semua Level',
    gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
  },
  {
    id: 'find_makeup',
    title: 'Find The Makeup',
    subtitle: 'Temukan kosmetik pesanan di meja rias sebelum waktu habis!',
    icon: '🔎',
    badge: 'Kecepatan Mata',
    reward: 'Hingga 180 Koin',
    difficulty: 'Tantangan Waktu',
    gradient: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
  },
  {
    id: 'beauty_puzzle',
    title: 'Beauty Tile Puzzle',
    subtitle: 'Susun kembali potongan gambar kosmetik aesthetic 3x3',
    icon: '🧩',
    badge: 'Asah Otak',
    reward: 'Hingga 250 Koin',
    difficulty: 'Strategi',
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)'
  }
];

// 1. Color Matching Data
export const COLOR_MATCH_ROUNDS = [
  {
    targetColor: '#e85d75',
    name: 'Strawberry Velvet',
    category: 'Lip Mousse',
    options: ['#e85d75', '#d94b63', '#f48296', '#ca3850']
  },
  {
    targetColor: '#f78361',
    name: 'Juicy Coral Sunset',
    category: 'Cheek Blush',
    options: ['#f89679', '#f78361', '#e56c49', '#fba791']
  },
  {
    targetColor: '#9358a8',
    name: 'Lilac Orchid Shimmer',
    category: 'Eyeshadow',
    options: ['#7c4691', '#a871bc', '#9358a8', '#633475']
  },
  {
    targetColor: '#dba37b',
    name: 'Warm Caramel Honey',
    category: 'Cushion Foundation',
    options: ['#c98f65', '#dba37b', '#e5b591', '#bc8055']
  },
  {
    targetColor: '#b23b3b',
    name: 'Apple Red Vintage',
    category: 'Matte Lipstick',
    options: ['#9c2d2d', '#c44d4d', '#b23b3b', '#872121']
  },
  {
    targetColor: '#f8e09f',
    name: 'Champagne Sunlit',
    category: 'Highlighter Glow',
    options: ['#f8e09f', '#fae8b8', '#ebd186', '#fff1cc']
  }
];

// 2. Guess The Product Data
export const GUESS_PRODUCT_QUESTIONS = [
  {
    id: 1,
    clue: 'Produk base makeup berbentuk spons jaring (mesh) dalam kemasan compact yang praktis dibawa bepergian, memberi efek dewy segar.',
    silhouetteIcon: 'compact_cushion',
    correctAnswer: 'Cushion Foundation',
    options: ['Cushion Foundation', 'Setting Powder', 'Blush Cream', 'Face Primer'],
    explanation: 'Cushion adalah alas bedak portabel dengan bantalan spons yang populer dalam K-Beauty.'
  },
  {
    id: 2,
    clue: 'Cairan pewarna bibir dengan formula water-based atau gel yang meresap ke lapisan bibir, tahan lama dan memberi rona segar alami.',
    silhouetteIcon: 'lip_tint',
    correctAnswer: 'Lip Tint',
    options: ['Lip Balm', 'Lip Tint', 'Lip Liner', 'Lip Gloss'],
    explanation: 'Lip Tint mewarnai bibir dengan stain ringan yang awet seharian tanpa transfer.'
  },
  {
    id: 3,
    clue: 'Cairan mist semprot yang diaplikasikan di akhir tahapan makeup untuk mengunci seluruh riasan agar tahan 16 jam tanpa luntur.',
    silhouetteIcon: 'spray_bottle',
    correctAnswer: 'Setting Spray',
    options: ['Facial Wash', 'Setting Spray', 'Micellar Water', 'Face Essence'],
    explanation: 'Setting spray menyatukan bedak dan foundation sehingga makeup tahan air dan minyak.'
  },
  {
    id: 4,
    clue: 'Alat aplikator berbentuk tetesan air (teardrop) dari busa lembut yang dibasahi sebelum meratakan foundation di wajah.',
    silhouetteIcon: 'beauty_sponge',
    correctAnswer: 'Beauty Blender / Sponge',
    options: ['Kabuki Brush', 'Beauty Blender / Sponge', 'Cotton Pad', 'Silicone Spatula'],
    explanation: 'Beauty sponge lembap menyerap kelebihan produk dan memberikan hasil akhir flawless tanpa garis goresan.'
  },
  {
    id: 5,
    clue: 'Kosmetik dengan partikel kilau pemantul cahaya yang dioleskan pada tulang pipi, cupids bow, dan ujung hidung.',
    silhouetteIcon: 'sparkle_compact',
    correctAnswer: 'Highlighter',
    options: ['Bronzer', 'Highlighter', 'Concealer', 'Loose Powder'],
    explanation: 'Highlighter memberi ilusi dimensi dan efek wajah bercahaya sehat saat tertimpa cahaya.'
  }
];

// 3. Makeup Quiz Data
export const BEAUTY_QUIZ_QUESTIONS = [
  {
    question: 'Warna pembuluh darah nadi berwarna hijau di bawah sinar matahari menunjukkan undertone kulit...',
    options: ['Cool Undertone', 'Warm Undertone', 'Neutral Undertone', 'Sensitive Undertone'],
    correct: 1,
    fact: 'Urat nadi hijau mengindikasikan warm (kuning langsat / sawo matang), sedangkan biru/ungu mengindikasikan cool undertone.'
  },
  {
    question: 'Manakah urutan tahapan makeup complexion yang paling tepat?',
    options: [
      'Primer -> Foundation -> Concealer -> Setting Powder',
      'Bedak -> Foundation -> Primer -> Lipstik',
      'Concealer -> Setting Spray -> Foundation -> Bedak',
      'Foundation -> Primer -> Bedak -> Concealer'
    ],
    correct: 0,
    fact: 'Primer menyiapkan tekstur kulit, disusul alas bedak, koreksi noda dengan concealer, lalu dikunci dengan bedak tabur.'
  },
  {
    question: 'Apa fungsi utama dari Color Corrector berwarna peach atau orange?',
    options: [
      'Menutupi jerawat kemerahan',
      'Menyamarkan mata panda dan lingkar hitam gelap',
      'Memberi kilau glowing pada pipi',
      'Membuat alis tampak lebih tebal'
    ],
    correct: 1,
    fact: 'Warna peach/orange berlawanan dengan warna biru/gelap pada roda warna sehingga efektif menetralkan mata panda.'
  },
  {
    question: 'Kandungan skincare populer yang sering ada dalam cushion lokal untuk memperkuat skin barrier adalah...',
    options: ['Ceramide & Centella Asiatica', 'Alkohol Denat', 'Parfum Sintetik', 'Trikoslan'],
    correct: 0,
    fact: 'Ceramide mengunci kelembapan dan Cica menenangkan kulit agar tidak iritasi saat seharian memakai makeup.'
  },
  {
    question: 'Mengapa beauty sponge harus diperas dalam keadaan lembap sebelum meratakan foundation?',
    options: [
      'Agar sponge terasa dingin di wajah',
      'Agar sponge tidak menyerap produk terlalu banyak dan hasil blend mulus',
      'Agar warna foundation menjadi lebih terang',
      'Agar sponge tidak cepat kotor'
    ],
    correct: 1,
    fact: 'Sponge yang basah telah terisi air sehingga tidak akan menyedot cairan foundation, menghasilkan aplikasi dewy sempurna.'
  },
  {
    question: 'Teknik merias bibir dengan warna lebih gelap di bagian tengah dan warna nude di bagian luar disebut...',
    options: ['Overlined Lips', 'Ombre Lips (Gradient Lips)', 'Matte Blocking', 'Contour Lips'],
    correct: 1,
    fact: 'Ombre lips terinspirasi dari tren K-Beauty untuk menciptakan ilusi bibir mungil dan youthful.'
  },
  {
    question: 'Untuk tipe kulit sangat berminyak, formula foundation manakah yang paling direkomendasikan?',
    options: ['Glowy Dewy Cushion', 'Velvet Matte / Oil-Control Foundation', 'Hydrating Face Oil', 'Shimmer Liquid'],
    correct: 1,
    fact: 'Formula matte mampu menyerap sebum berlebih dan menjaga wajah tetap segar bebas kilap minyak seharian.'
  }
];

// 4. Find The Makeup Items
export const FIND_MAKEUP_ITEMS = [
  { id: 'lip_velvet', name: 'Lip Velvet', icon: '💄', color: '#ff4d6d' },
  { id: 'cushion_compact', name: 'Cushion', icon: '🧴', color: '#f7c59f' },
  { id: 'blush_palette', name: 'Blush Palette', icon: '🌸', color: '#ff85a1' },
  { id: 'eyeliner_pen', name: 'Eyeliner Pen', icon: '🖊️', color: '#2b2d42' },
  { id: 'mascara_wand', name: 'Mascara', icon: '👁️', color: '#8338ec' },
  { id: 'makeup_brush', name: 'Makeup Brush', icon: '🖌️', color: '#e0a96d' },
  { id: 'perfume_bottle', name: 'Parfum', icon: '✨', color: '#ffb703' },
  { id: 'hair_clip', name: 'Hair Clip', icon: '🎀', color: '#fb6f92' }
];

// 5. Beauty Tile Puzzle Images / Patterns
export const PUZZLE_LEVELS = [
  {
    id: 1,
    title: 'Aesthetic Vanity Mirror',
    gridSize: 3,
    reward: 150,
    tiles: [
      '💄', '🌸', '✨',
      '🧴', '👑', '🎀',
      '💎', '👁️', null
    ]
  },
  {
    id: 2,
    title: 'Goddess Glam Collection',
    gridSize: 3,
    reward: 200,
    tiles: [
      '💅', '💄', '🌹',
      '✨', '👸', '🪞',
      '💍', '🎁', null
    ]
  }
];
