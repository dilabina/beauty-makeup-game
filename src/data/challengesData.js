export const CHALLENGES = [
  {
    id: 'natural_makeup',
    title: 'Natural "No-Makeup" Look',
    category: 'Daily Fresh',
    icon: '🌸',
    badge: 'Beginner Friendly',
    levelRequirement: 1,
    themeColor: '#ff8ca3',
    bannerGradient: 'linear-gradient(135deg, #ffd1dc 0%, #ffe3e3 100%)',
    description: 'Ciptakan tampilan wajah yang segar, berseri alami seolah tanpa makeup. Kunci utama adalah complexion ringan dewy, bibir nude peach, dan bulu mata natural.',
    requirements: [
      'Alis tampak natural (straight atau soft arch)',
      'Eyeshadow bernuansa nude earthy atau rose lembut',
      'Blush on warna baby pink atau peach',
      'Lipstik warna nude peach atau natural glaze',
      'Eyeliner tipis alami atau tanpa eyeliner tajam'
    ],
    tips: 'Gunakan blush on di apple of cheeks dan hindari warna lipstik yang terlalu gelap atau tebal.',
    rewardCoins: 150,
    checkScore: (makeup) => {
      let score = 50; // base score
      let feedback = [];

      // Check lipstick
      if (['lip_nude_peach', 'none', 'lip_rose_gloss'].includes(makeup.lipstickId)) {
        score += 15;
        feedback.push('Warna bibir sangat natural dan segar! (+15)');
      } else if (['lip_cherry_red', 'lip_plum_wine'].includes(makeup.lipstickId)) {
        score -= 10;
        feedback.push('Warna bibir terlalu mencolok untuk tema natural. (-10)');
      }

      // Check blush
      if (['bl_baby_pink', 'bl_peach_coral'].includes(makeup.blushId)) {
        score += 15;
        feedback.push('Rona pipi tampak sehat dan alami! (+15)');
      }

      // Check eyeshadow
      if (['none', 'warm_nude', 'rose_gold'].includes(makeup.eyeshadowId)) {
        score += 10;
        feedback.push('Gradasi eyeshadow pas dan tidak berlebihan! (+10)');
      } else if (makeup.eyeshadowId === 'smokey_noir') {
        score -= 15;
        feedback.push('Smokey eye terlalu tebal untuk tema ini. (-15)');
      }

      // Check eyeliner
      if (['none', 'subtle_tight'].includes(makeup.eyelinerStyle)) {
        score += 10;
        feedback.push('Eyeliner halus melengkapi no-makeup look! (+10)');
      }

      return { score: Math.min(100, Math.max(30, score)), feedback };
    }
  },
  {
    id: 'korean_makeup',
    title: 'K-Beauty Idol Look',
    category: 'Trend K-Pop',
    icon: '✨',
    badge: 'Popular',
    levelRequirement: 1,
    themeColor: '#ff6b8b',
    bannerGradient: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
    description: 'Riasan ala idol Korea dengan bibir gradasi ombre strawberry yang juicy, puppy eyes imut, alis lurus lembut, dan pipi peach bercahaya.',
    requirements: [
      'Bibir teknik K-Beauty Strawberry Ombre',
      'Bentuk alis Soft Straight ala Korea',
      'Eyeliner Puppy Korean Style yang membuat mata berbinar',
      'Blush on fresh peach atau baby pink',
      'Shimmer glowing aegyo-sal'
    ],
    tips: 'Padukan Korean puppy liner dengan ombre lips untuk skor maksimal!',
    rewardCoins: 200,
    checkScore: (makeup) => {
      let score = 45;
      let feedback = [];

      if (makeup.lipstickId === 'lip_korean_ombre') {
        score += 20;
        feedback.push('Sempurna! Ombre lips K-Beauty sangat otentik! (+20)');
      } else if (makeup.lipstickId === 'lip_rose_gloss') {
        score += 12;
        feedback.push('Bibir juicy gloss cocok untuk gaya K-pop! (+12)');
      }

      if (makeup.eyelinerStyle === 'puppy_korean') {
        score += 15;
        feedback.push('Puppy eyeliner memberi efek mata bulat menggemaskan! (+15)');
      }

      if (makeup.eyebrowShape === 'straight_korean') {
        score += 10;
        feedback.push('Bentuk alis lurus khas K-Beauty! (+10)');
      }

      if (['bl_peach_coral', 'bl_baby_pink'].includes(makeup.blushId)) {
        score += 10;
        feedback.push('Rona pipi cerah dan youthful! (+10)');
      }

      return { score: Math.min(100, Math.max(35, score)), feedback };
    }
  },
  {
    id: 'party_makeup',
    title: 'Night Party Glamour',
    category: 'Night Out',
    icon: '🪩',
    badge: 'Exciting',
    levelRequirement: 2,
    themeColor: '#9c27b0',
    bannerGradient: 'linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)',
    description: 'Siap jadi pusat perhatian di pesta malam hari! Kombinasikan winged eyeliner dramatis, shimmer berkilau, dan bibir bold red atau plum yang memikat.',
    requirements: [
      'Winged cat eye atau dramatic eyeliner',
      'Eyeshadow berkilau glam (Golden Goddess atau Smokey Noir)',
      'Maskara / bulu mata bervolume ekstra',
      'Lipstik bold Hollywood Red atau Berry Gloss',
      'Aksesoris anting berkilau untuk menyempurnakan look'
    ],
    tips: 'Jangan ragu tampil berani dengan shimmer emas dan riasan mata tegas!',
    rewardCoins: 250,
    checkScore: (makeup) => {
      let score = 40;
      let feedback = [];

      if (['classic_wing', 'dramatic_siren'].includes(makeup.eyelinerStyle)) {
        score += 20;
        feedback.push('Winged eyeliner tajam dan sangat memukau! (+20)');
      }

      if (['golden_goddess', 'smokey_noir', 'lilac_fairy'].includes(makeup.eyeshadowId)) {
        score += 15;
        feedback.push('Eyeshadow berkilau sempurna untuk suasana pesta malam! (+15)');
      }

      if (['lip_cherry_red', 'lip_plum_wine'].includes(makeup.lipstickId)) {
        score += 15;
        feedback.push('Bibir bold menjadi statement yang spektakuler! (+15)');
      }

      if (['volume_doll', 'glam_falsies'].includes(makeup.mascaraId)) {
        score += 10;
        feedback.push('Bulu mata lentik maksimal memberi kedalaman tatapan! (+10)');
      }

      return { score: Math.min(100, Math.max(30, score)), feedback };
    }
  },
  {
    id: 'wedding_makeup',
    title: 'Romantic Bridal Dream',
    category: 'Special Occasion',
    icon: '👰',
    badge: 'Masterclass',
    levelRequirement: 2,
    themeColor: '#e91e63',
    bannerGradient: 'linear-gradient(135deg, #fff0f5 0%, #ffd6e0 100%)',
    description: 'Riasan pengantin impian yang abadi dan anggun. Menampilkan rona rose gold romantis, champagne highlighter yang elegan, serta bibir velvet rose yang tahan lama.',
    requirements: [
      'Eyeshadow Rose Champagne atau Sunset Peach romantis',
      'Blush on Dusty Rose atau Baby Doll Pink dengan teknik draping halus',
      'Highlighter champagne silk pada tulang pipi dan hidung',
      'Lipstik Bridal Romantic Rose',
      'Aksesoris tiara atau anting mutiara elegan'
    ],
    tips: 'Padukan aksesoris mutiara dan sentuhan rose gold untuk aura pengantin agung.',
    rewardCoins: 300,
    checkScore: (makeup) => {
      let score = 40;
      let feedback = [];

      if (['lip_wedding_rose', 'lip_rose_gloss', 'bl_dusty_rose'].includes(makeup.lipstickId)) {
        score += 20;
        feedback.push('Warna bibir rose bridal sangat anggun dan fotogenik! (+20)');
      }

      if (['rose_gold', 'golden_goddess'].includes(makeup.eyeshadowId)) {
        score += 15;
        feedback.push('Shimmer rose champagne memberi aura pengantin suci! (+15)');
      }

      if (makeup.highlighterId === 'hl_champagne' || makeup.highlighterId === 'hl_rose_gold') {
        score += 15;
        feedback.push('Kilau highlighter lembut menciptakan efek candlelight glow! (+15)');
      }

      if (makeup.accessories?.hair === 'clip_crystal_tiara' || makeup.accessories?.earrings === 'ear_pearl') {
        score += 10;
        feedback.push('Aksesoris tiara/mutiara menyempurnakan keanggunan! (+10)');
      }

      return { score: Math.min(100, Math.max(35, score)), feedback };
    }
  },
  {
    id: 'graduation_makeup',
    title: 'Flawless Graduation Day',
    category: 'Milestone',
    icon: '🎓',
    badge: 'Popular',
    levelRequirement: 3,
    themeColor: '#e67e22',
    bannerGradient: 'linear-gradient(135deg, #ffeedd 0%, #ffe0b2 100%)',
    description: 'Makeup wisuda harus tahan berjam-jam, flawless di kamera foto studio, dan tetap segar elegan. Complexion semi-matte, bibir caramel nude, dan mata berdimensi.',
    requirements: [
      'Complexion matte atau satin yang tahan seharian',
      'Alis rapi terdefinisi (soft arch)',
      'Eyeshadow warm earthy nude atau sunset coral',
      'Lipstik Warm Caramel Macchiato atau Nude Peach',
      'Maskara lentik yang tahan lama'
    ],
    tips: 'Gunakan finishing matte/satin agar tidak kilap saat difoto wisuda.',
    rewardCoins: 250,
    checkScore: (makeup) => {
      let score = 45;
      let feedback = [];

      if (['lip_caramel_nude', 'lip_nude_peach', 'lip_wedding_rose'].includes(makeup.lipstickId)) {
        score += 20;
        feedback.push('Nuansa bibir elegan, sangat cocok dengan toga wisuda! (+20)');
      }

      if (['warm_nude', 'sunset_peach'].includes(makeup.eyeshadowId)) {
        score += 15;
        feedback.push('Dimensi mata rapi dan sangat fotogenik! (+15)');
      }

      if (['straight_korean', 'soft_arch'].includes(makeup.eyebrowShape)) {
        score += 10;
        feedback.push('Bentuk alis simetris dan rapi untuk potret kenangan! (+10)');
      }

      if (makeup.mascaraId !== 'none') {
        score += 10;
        feedback.push('Bulu mata lentik membuka kelopak mata dengan cantik! (+10)');
      }

      return { score: Math.min(100, Math.max(30, score)), feedback };
    }
  },
  {
    id: 'glam_makeup',
    title: 'High-Fashion Bold Glam',
    category: 'Runway Couture',
    icon: '👑',
    badge: 'Expert',
    levelRequirement: 3,
    themeColor: '#d32f2f',
    bannerGradient: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%)',
    description: 'Kreativitas tingkat tinggi seorang makeup artist profesional! Smokey eye cut crease, winged eyeliner tajam, bibir plum atau cherry berkarakter, dan glowing highlight.',
    requirements: [
      'Dramatic Siren Eyeliner wing tajam',
      'Smokey Noir atau Golden Shimmer eyeshadow berani',
      'Mega Glam Dramatic Falsies lashes',
      'Lipstik Velvet Plum Wine atau Hollywood Red',
      'Alis High Arch tegas berwibawa'
    ],
    tips: 'Ciptakan kontras dramatis antara mata tajam dan bibir bold.',
    rewardCoins: 350,
    checkScore: (makeup) => {
      let score = 35;
      let feedback = [];

      if (makeup.eyelinerStyle === 'dramatic_siren' || makeup.eyelinerStyle === 'classic_wing') {
        score += 20;
        feedback.push('Eyeliner tajam memancarkan aura fierce runway! (+20)');
      }

      if (['smokey_noir', 'golden_goddess'].includes(makeup.eyeshadowId)) {
        score += 20;
        feedback.push('Smokey eye berpadu sempurna dengan look glamor! (+20)');
      }

      if (['lip_plum_wine', 'lip_cherry_red'].includes(makeup.lipstickId)) {
        score += 15;
        feedback.push('Warna bibir bervolume dan sangat berani! (+15)');
      }

      if (makeup.eyebrowShape === 'high_arch') {
        score += 10;
        feedback.push('High arch brows memberikan ekspresi supermodel! (+10)');
      }

      return { score: Math.min(100, Math.max(30, score)), feedback };
    }
  }
];
