import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Clock,
  Filter,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { apiClient } from '../../services/apiClient.js';
import { EducationMaterial } from '../../types/index.js';
import { TiltCard } from '../../components/animations/TiltCard.js';
import { ParallaxLayer } from '../../components/animations/ParallaxScene.js';

const EDUCATION_CATEGORY_LABELS: Record<string, string> = {
  'pengenalan-dasar': 'Pengenalan Dasar',
  'panduan-tindakan': 'Panduan Tindakan',
  'hak-dan-regulasi': 'Hak dan Regulasi',
};

const getEducationCategoryLabel = (category: string): string =>
  EDUCATION_CATEGORY_LABELS[category] ??
  category.replace(/[-_]/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

export const Edukasi: React.FC = () => {
  const [materials, setMaterials] = useState<EducationMaterial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [educationCategories, setEducationCategories] = useState<string[]>([]);
  const [activeArticle, setActiveArticle] = useState<EducationMaterial | null>(null);

  const categories = [
    { value: '', label: 'Semua' },
    ...educationCategories.map((category) => ({
      value: category,
      label: getEducationCategoryLabel(category),
    })),
  ];

  useEffect(() => {
    apiClient
      .getEducationCategories()
      .then((data) => setEducationCategories(data))
      .catch((err) => {
        console.error('Failed to load education categories', err);
      });
  }, []);

  const fetchMaterials = () => {
    setLoading(true);
    setError(null);
    apiClient
      .getEducationMaterials(search, selectedCategory)
      .then((data) => {
        setMaterials(data);
        setError(null);
      })
      .catch((err) => {
        console.error('Failed to load education materials', err);
        setError(err.message || 'Gagal memuat materi edukasi. Periksa koneksi internet Anda.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMaterials();
  }, [search, selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Header Banner */}
      <ParallaxLayer speed={-0.03} mouseFactor={6}>
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-yellow-200/75 text-amber-950 border border-yellow-400/60 backdrop-blur-md">
            <BookOpen className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Mini Learning Management System (LMS)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#271F16]">
            Pusat Literasi &amp; Edukasi Anti-Perundungan
          </h1>
          <p className="text-sm text-stone-600">
            Pahami bentuk-bentuk kekerasan, kenali hak perlindungan Anda, dan pelajari cara menjadi
            upstander yang membela sesama teman.
          </p>
        </div>
      </ParallaxLayer>

      {/* Search and Category Filter Bar */}
      <div className="rounded-3xl glass-panel p-6 shadow-md space-y-5">
        <div className="relative">
          <Search className="w-5 h-5 text-[#D97706] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari topik atau kata kunci (contoh: cyberbullying, upstander, fisik)..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl glass-input text-sm text-[#271F16]"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <Filter className="w-4 h-4 text-[#D97706] shrink-0 ml-1" />
          {categories.map((category) => (
            <button
              key={category.value || 'all'}
              type="button"
              onClick={() => setSelectedCategory(category.value)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === category.value
                  ? 'btn-warm-gold'
                  : 'bg-white/70 hover:bg-white text-stone-600 border border-amber-200/80'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Materials Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 rounded-3xl glass-panel animate-pulse"></div>
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-16 px-6 rounded-3xl glass-panel border border-rose-200/80 bg-rose-50/40 space-y-4">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#271F16]">Gagal Memuat Materi Edukasi</h3>
            <p className="text-xs text-rose-700 max-w-md mx-auto">{error}</p>
          </div>
          <button
            type="button"
            onClick={fetchMaterials}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs btn-warm-gold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Coba Lagi</span>
          </button>
        </div>
      ) : materials.length === 0 ? (
        <div className="text-center py-16 rounded-3xl glass-panel">
          <Sparkles className="w-12 h-12 text-amber-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#271F16]">Tidak Ada Materi yang Cocok</h3>
          <p className="text-xs text-stone-500 mt-1">Coba gunakan kata kunci pencarian yang lain atau pilih kategori Semua.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((item) => (
            <TiltCard key={item.id} maxTilt={6} className="h-full">
              <article
                onClick={() => setActiveArticle(item)}
                className="h-full flex flex-col justify-between p-6 rounded-3xl glass-card group cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded-lg font-bold bg-yellow-100/90 text-amber-900 border border-yellow-300/70">
                      {getEducationCategoryLabel(item.category)}
                    </span>
                    <span className="flex items-center gap-1 text-stone-500 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                      <span>{item.reading_minutes} mnt baca</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#271F16] group-hover:text-[#B45309] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-amber-900/10 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#B45309] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      )}

      {/* ARTICLE READER MODAL */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-3xl max-h-[90vh] glass-panel bg-[#FFFDF7]/95 rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-white">
            {/* Modal Header */}
            <div className="p-6 border-b border-amber-900/10 flex items-start justify-between bg-yellow-50/70">
              <div className="space-y-1 pr-6">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
                  {getEducationCategoryLabel(activeArticle.category)} • {activeArticle.reading_minutes} Menit Baca
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#271F16] leading-snug">
                  {activeArticle.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="p-2 rounded-xl text-stone-400 hover:text-[#271F16] hover:bg-amber-100/60 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-stone-700 leading-relaxed font-sans">
              <div className="p-4 rounded-2xl bg-yellow-100/65 border border-yellow-300/80 font-medium italic text-[#271F16]">
                "{activeArticle.summary}"
              </div>

              <div className="prose prose-stone max-w-none space-y-4 whitespace-pre-line text-sm leading-relaxed">
                {activeArticle.content}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-6 border-t border-amber-900/10 bg-yellow-50/50 flex items-center justify-between">
              <span className="text-xs text-stone-500">
                Materi terverifikasi Tim Psikologi Pendidikan RUANGAMAN
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-6 py-2.5 rounded-xl font-bold text-xs btn-warm-gold cursor-pointer"
              >
                Tutup Pembaca
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
