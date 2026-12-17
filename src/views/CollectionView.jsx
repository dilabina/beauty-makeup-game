import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/audioController';
import {
  LOCAL_BRANDS,
  PRODUCT_CATEGORIES,
  LOCAL_PRODUCTS
} from '../data/localBrandsData';
import {
  ShoppingBag,
  Search,
  Sparkles,
  Filter,
  ArrowRight,
  ShieldCheck,
  Star,
  Palette
} from 'lucide-react';

export const CollectionView = ({ setTab }) => {
  const { setTryBrandProduct, showNotification } = useGame();
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered Products
  const filteredProducts = LOCAL_PRODUCTS.filter((prod) => {
    const matchBrand = selectedBrand === 'all' || prod.brand === selectedBrand;
    const matchCat = selectedCategory === 'all' || prod.category === selectedCategory;
    const matchQuery =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchBrand && matchCat && matchQuery;
  });

  const handleTryInStudio = (prod) => {
    sound.playSparkle();
    setTryBrandProduct(prod);
    setTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-container space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 p-6 sm:p-10 text-white shadow-xl shadow-rose-300/30">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
            <ShoppingBag size={14} />
            <span>Indonesian Pride Cosmetics</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-heading">
            Local Beauty Collection
          </h1>
          <p className="text-xs sm:text-sm text-pink-100 font-medium leading-relaxed">
            Eksplorasi mahakarya kosmetik dari 11 brand lokal terbaik Indonesia: Wardah, Emina, Somethinc, Azarine, N'PURE, Hanasui, Make Over, ESQA, Skintific, True to Skin, hingga G2G. Coba langsung produknya di karakter virtualmu!
          </p>
        </div>
      </div>

      {/* Search Bar & Filters */}
      <div className="glass-card p-4 sm:p-6 space-y-4 bg-white/95">
        {/* Search Input */}
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari produk (contoh: Velvet Lip Mousse, Cushion, Eyeliner, Sunscreen)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-pink-200 focus:outline-none focus:border-pink-500 text-sm font-semibold placeholder:text-gray-400 bg-pink-50/30"
          />
        </div>

        {/* Filter by Category */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          <span className="text-xs font-bold text-gray-500 shrink-0 flex items-center gap-1 pl-1">
            <Filter size={14} />
            <span>Kategori:</span>
          </span>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                sound.playClick();
                setSelectedCategory(cat.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-pink-500 text-white shadow-xs'
                  : 'bg-pink-50/60 text-gray-700 hover:bg-pink-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Filter by Brand Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin border-t border-pink-100 pt-3">
          <span className="text-xs font-bold text-gray-500 shrink-0 pl-1">Brand:</span>
          {LOCAL_BRANDS.map((br) => (
            <button
              key={br.id}
              onClick={() => {
                sound.playClick();
                setSelectedBrand(br.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedBrand === br.id
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xs'
                  : 'bg-white border border-pink-100 text-gray-700 hover:border-pink-300'
              }`}
            >
              {br.name}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((prod) => (
          <div
            key={prod.id}
            className="glass-card p-5 sm:p-6 flex flex-col justify-between border border-pink-100 hover:border-pink-300 bg-white/95 group transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              {/* Product Card Top: Brand Badge & BPOM Verified */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full text-white shadow-xs"
                  style={{ background: prod.accentColor || '#ff6b8b' }}
                >
                  {prod.brand}
                </span>

                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <ShieldCheck size={12} />
                  <span>BPOM: {prod.bpom}</span>
                </div>
              </div>

              {/* Realistic Cosmetic Product Graphic Art */}
              <div className="w-full h-44 rounded-2xl bg-gradient-to-tr from-pink-50/60 to-purple-50/60 border border-pink-100 flex items-center justify-center p-4 relative overflow-hidden mb-4 group-hover:scale-102 transition-transform">
                <ProductGraphicVisual iconType={prod.iconType} accentColor={prod.accentColor} shades={prod.shades} />

                {/* Rating Badge */}
                <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-lg text-xs font-bold text-gray-700 shadow-xs border border-pink-100">
                  <Star size={12} className="text-amber-400 fill-amber-400" />
                  <span>{prod.rating}</span>
                </div>
              </div>

              {/* Category & Title */}
              <div className="space-y-1 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-pink-500">
                  {prod.category}
                </span>
                <h3 className="text-base font-bold font-heading text-gray-800 group-hover:text-pink-600 transition-colors line-clamp-2">
                  {prod.name}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3">
                {prod.description}
              </p>

              {/* Shade Swatches (if available) */}
              {prod.shades && prod.shades.length > 0 && (
                <div className="mb-4 bg-pink-50/40 p-2.5 rounded-xl border border-pink-100/60">
                  <p className="text-[10px] font-bold text-gray-500 uppercase mb-1.5">
                    Pilihan Warna Shade:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {prod.shades.map((sh, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-700 bg-white px-2 py-0.5 rounded-md border border-gray-200"
                        title={sh.name}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-gray-300"
                          style={{ background: sh.hex }}
                        />
                        <span className="truncate max-w-[120px]">{sh.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom: Price & "Coba di Studio" CTA */}
            <div className="pt-3 border-t border-pink-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-semibold">Estimasi Harga</p>
                <p className="text-sm font-extrabold font-heading text-pink-700">
                  {prod.price}
                </p>
              </div>

              <button
                onClick={() => handleTryInStudio(prod)}
                className="btn-cute btn-cute-primary text-xs px-4 py-2"
                title="Aplikasikan produk ini pada karakter di Makeup Studio"
              >
                <Palette size={14} />
                <span>Coba di Studio</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 glass-card space-y-3">
          <span className="text-4xl block">🔍</span>
          <p className="text-sm font-bold text-gray-700">Tidak ada produk yang cocok dengan pencarianmu.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedBrand('all');
              setSelectedCategory('all');
            }}
            className="text-xs font-bold text-pink-600 hover:underline"
          >
            Reset Filter Pencarian
          </button>
        </div>
      )}
    </div>
  );
};

// Vector SVG Graphic Art for Authentic Cosmetic Products
const ProductGraphicVisual = ({ iconType, accentColor = '#ff6b8b', shades }) => {
  const primaryShade = shades && shades[0] ? shades[0].hex : accentColor;

  return (
    <svg viewBox="0 0 160 120" className="w-36 h-28 drop-shadow-md">
      {/* CUSHION COMPACT */}
      {iconType === 'cushion' && (
        <g>
          {/* Base outer compact disc */}
          <ellipse cx="80" cy="65" rx="50" ry="32" fill="#fdfbf7" stroke="#e6dfd5" strokeWidth="2" />
          <ellipse cx="80" cy="62" rx="42" ry="24" fill="#2b2353" />
          <ellipse cx="80" cy="60" rx="36" ry="18" fill={primaryShade} opacity="0.9" />
          {/* Mesh pattern dots */}
          <ellipse cx="80" cy="60" rx="28" ry="12" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
          {/* Puff */}
          <ellipse cx="110" cy="50" rx="18" ry="14" fill="#f5f5f5" stroke="#ccc" strokeWidth="1.2" transform="rotate(15 110 50)" />
          <path d="M96 50 L124 50" stroke="#333" strokeWidth="2.5" transform="rotate(15 110 50)" />
        </g>
      )}

      {/* LIPSTICK / LIP MOUSSE */}
      {(iconType === 'lipstick' || iconType === 'lip_mousse' || iconType === 'lip_cream') && (
        <g transform="translate(15, 0)">
          {/* Tube bottom */}
          <rect x="55" y="45" width="26" height="50" rx="4" fill="#222222" />
          <rect x="57" y="47" width="22" height="46" rx="2" fill="none" stroke="#444" strokeWidth="1" />
          {/* Gold neck */}
          <rect x="58" y="32" width="20" height="14" fill="#d4af37" />
          {/* Lipstick bullet slant */}
          <path d="M59 32 L59 18 Q68 10 77 15 L77 32 Z" fill={primaryShade} />
          {/* Gloss shimmer reflection */}
          <path d="M62 30 L62 19" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </g>
      )}

      {/* LIP TINT / GLOSS */}
      {(iconType === 'liptint' || iconType === 'gloss') && (
        <g transform="translate(15, 0)">
          {/* Clear acrylic bottle */}
          <rect x="55" y="40" width="28" height="55" rx="6" fill="#ffffff" stroke="#e0e0e0" strokeWidth="1.5" opacity="0.8" />
          {/* Tint juice inside */}
          <rect x="59" y="52" width="20" height="38" rx="4" fill={primaryShade} />
          {/* Bottle cap */}
          <rect x="57" y="18" width="24" height="22" rx="4" fill={accentColor} />
          {/* Glass highlight */}
          <line x1="62" y1="46" x2="62" y2="88" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </g>
      )}

      {/* COMPACT BLUSH / POWDER */}
      {(iconType === 'compact' || iconType === 'cushion_blush') && (
        <g>
          {/* Compact box */}
          <rect x="45" y="25" width="70" height="65" rx="14" fill="#fff0f5" stroke="#f8bbd0" strokeWidth="2" />
          <rect x="55" y="35" width="50" height="45" rx="8" fill={primaryShade} />
          {/* Embossed flower / logo on powder */}
          <circle cx="80" cy="57" r="10" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />
        </g>
      )}

      {/* EYESHADOW PALETTE */}
      {iconType === 'palette' && (
        <g>
          {/* Palette casing */}
          <rect x="35" y="25" width="90" height="68" rx="8" fill="#1c1c1c" stroke="#d4af37" strokeWidth="2" />
          {/* 6 Pan shadows */}
          <rect x="43" y="33" width="22" height="22" rx="4" fill="#f79f8b" />
          <rect x="69" y="33" width="22" height="22" rx="4" fill="#c69255" />
          <rect x="95" y="33" width="22" height="22" rx="4" fill="#9a6b52" />
          <rect x="43" y="61" width="22" height="22" rx="4" fill="#e4c47f" />
          <rect x="69" y="61" width="22" height="22" rx="4" fill="#b36b75" />
          <rect x="95" y="61" width="22" height="22" rx="4" fill="#4a2e18" />
        </g>
      )}

      {/* MASCARA / EYELINER PEN */}
      {(iconType === 'mascara' || iconType === 'eyeliner') && (
        <g transform="translate(10, 0)">
          {/* Sleek wand tube */}
          <rect x="60" y="20" width="16" height="80" rx="6" fill="#111111" />
          <rect x="62" y="48" width="12" height="3" fill="#d4af37" />
          {/* Brush head */}
          <path d="M68 20 L68 6" stroke="#999" strokeWidth="2" />
          <ellipse cx="68" cy="10" rx="3.5" ry="6" fill="#222" />
        </g>
      )}

      {/* SUNSCREEN / MOISTURIZER / MIST */}
      {(iconType === 'sunscreen' || iconType === 'moisturizer' || iconType === 'mist' || iconType === 'toner') && (
        <g transform="translate(10, 0)">
          {/* Bottle body */}
          <rect x="52" y="32" width="36" height="64" rx="8" fill="#ffffff" stroke="#e0e0e0" strokeWidth="2" />
          <rect x="58" y="42" width="24" height="44" rx="4" fill={accentColor} opacity="0.25" />
          {/* Pump / Cap */}
          <rect x="60" y="18" width="20" height="14" rx="3" fill={accentColor} />
          {/* Droplet icon */}
          <path d="M70 54 Q75 62 70 66 Q65 62 70 54 Z" fill={accentColor} />
        </g>
      )}
    </svg>
  );
};
