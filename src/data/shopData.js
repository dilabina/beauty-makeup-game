export const LEVEL_TIERS = [
  { level: 1, title: 'Makeup Beginner', minXp: 0, maxXp: 300, badge: '🌱', perk: 'Akses Makeup Studio dasar & tantangan harian' },
  { level: 2, title: 'Makeup Enthusiast', minXp: 300, maxXp: 800, badge: '🌸', perk: 'Membuka tantangan Party & Wedding Makeup' },
  { level: 3, title: 'Makeup Artist', minXp: 800, maxXp: 1600, badge: '🎨', perk: 'Membuka tantangan Glam & Graduation' },
  { level: 4, title: 'Beauty Expert', minXp: 1600, maxXp: 2800, badge: '👑', perk: 'Diskon 20% belanja item studio kosmetik' },
  { level: 5, title: 'Master Glam Diva', minXp: 2800, maxXp: 5000, badge: '💎', perk: 'Gelar kehormatan MUA Diva & mahkota eksklusif' }
];

export const UNLOCKABLE_SHOP_ITEMS = [
  {
    id: 'hair_space_buns',
    name: 'Playful Space Buns',
    category: 'Hairstyle',
    price: 350,
    icon: '🎀',
    description: 'Gaya rambut kuncir dua bundar yang playful dan super aesthetic ala influencer.'
  },
  {
    id: 'hair_straight_sleek',
    name: 'Sleek Straight Platinum',
    category: 'Hairstyle',
    price: 400,
    icon: '✨',
    description: 'Rambut lurus jatuh berkilau seperti kaca yang sangat elegan.'
  },
  {
    id: 'acc_crystal_tiara',
    name: 'Princess Sparkle Tiara',
    category: 'Accessories',
    price: 500,
    icon: '👑',
    description: 'Mahkota berlian berkilauan untuk riasan bertema pengantin dan runway.'
  },
  {
    id: 'acc_chandelier',
    name: 'Royal Chandelier Earrings',
    category: 'Accessories',
    price: 300,
    icon: '💎',
    description: 'Anting juntai kristal mewah yang menangkap cahaya dari segala sudut.'
  },
  {
    id: 'shade_holographic_gloss',
    name: 'Holographic Lip Glaze',
    category: 'Cosmetics',
    price: 450,
    icon: '💄',
    description: 'Kilau bibir dengan partikel prisma multi-dimensi berkilau magis.'
  },
  {
    id: 'color_lilac_dream',
    name: 'Lilac Dream Shadow Palette',
    category: 'Cosmetics',
    price: 400,
    icon: '🎨',
    description: 'Palet eyeshadow ungu lilac pastel yang sangat mempesona untuk festival look.'
  }
];

export const DAILY_REWARDS = [
  { day: 1, coins: 50, label: 'Day 1' },
  { day: 2, coins: 80, label: 'Day 2' },
  { day: 3, coins: 100, label: 'Day 3' },
  { day: 4, coins: 150, label: 'Day 4' },
  { day: 5, coins: 200, label: 'Day 5' },
  { day: 6, coins: 250, label: 'Day 6' },
  { day: 7, coins: 500, label: 'Day 7 Mystery Box', isSpecial: true }
];

export const ACHIEVEMENTS = [
  { id: 'first_look', title: 'First Glow Up', desc: 'Simpan riasan pertamamu di Makeup Studio', icon: '💄', reward: 100 },
  { id: 'challenge_ace', title: 'Challenge Ace', desc: 'Raih 3 bintang pada salah satu Beauty Challenge', icon: '⭐', reward: 150 },
  { id: 'quiz_master', title: 'Beauty Scholar', desc: 'Selesaikan kuis kecantikan dengan skor sempurna', icon: '🧠', reward: 200 },
  { id: 'collector_fan', title: 'Local Brand Enthusiast', desc: 'Coba produk lokal langsung di Makeup Studio', icon: '🇮🇩', reward: 100 },
  { id: 'puzzle_whiz', title: 'Puzzle Prodigy', desc: 'Selesaikan Beauty Tile Puzzle', icon: '🧩', reward: 180 }
];
