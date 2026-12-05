import React from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileText,
  Heart,
  Lock,
  Scale,
  Shield,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { TiltCard } from '../../components/animations/TiltCard.js';
import { ParallaxLayer } from '../../components/animations/ParallaxScene.js';

export const Tentang: React.FC = () => {
  return (
    <div className="space-y-12 max-w-5xl mx-auto">
      {/* Header Banner */}
      <ParallaxLayer speed={-0.04} mouseFactor={8}>
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-yellow-200/75 text-amber-950 border border-yellow-400/60 backdrop-blur-md">
            <Shield className="w-4 h-4 text-[#D97706]" />
            <span>Profil Platform &amp; Visi Misi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#271F16] tracking-tight">
            Mengenal <span className="text-[#D97706]">RUANGAMAN</span> Lebih Dekat
          </h1>
          <p className="text-base text-stone-600 leading-relaxed">
            Mewujudkan ekosistem pendidikan yang merdeka dari kekerasan, aman dari perundungan, dan
            penuh dengan kepedulian antarsesama siswa.
          </p>
        </section>
      </ParallaxLayer>

      {/* Pengertian & Latar Belakang */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        <TiltCard maxTilt={5} className="h-full">
          <div className="h-full p-8 rounded-3xl glass-panel space-y-4">
            <div className="w-12 h-12 rounded-2xl btn-warm-gold flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#271F16]">Apa itu RUANGAMAN?</h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              RUANGAMAN adalah sistem informasi berbasis web terintegrasi yang berfungsi sebagai portal
              pelaporan aman, sarana edukasi literasi pencegahan perundungan (LMS mini), dan jembatan
              penjadwalan konseling ramah anak antara siswa dengan Guru Bimbingan Konseling (BK) serta
              Tim Pencegahan dan Penanganan Kekerasan (TPPK) satuan pendidikan.
            </p>
          </div>
        </TiltCard>

        <TiltCard maxTilt={5} className="h-full">
          <div className="h-full p-8 rounded-3xl glass-panel space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300/70 text-[#B45309] flex items-center justify-center">
              <Scale className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#271F16]">Latar Belakang Regulasi</h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Dikembangkan berlandaskan mandat Permendikbudristek No. 46 Tahun 2023 tentang Pencegahan
              dan Penanganan Kekerasan di Satuan Pendidikan. Kami menjawab fenomena ketakutan siswa
              untuk melapor (<em>fear of retaliation</em>) dengan menyediakan mekanisme pelaporan anonim
              tanpa mengorbankan kepastian tindak lanjut kasus.
            </p>
          </div>
        </TiltCard>
      </section>

      {/* Tujuan & Manfaat */}
      <section className="p-8 sm:p-10 rounded-3xl glass-panel space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#271F16]">Tujuan &amp; Manfaat Platform</h2>
          <p className="text-sm text-stone-600">
            Didesain untuk melayani kebutuhan korban, saksi, maupun pendidik secara seimbang.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl glass-card space-y-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-100 border border-yellow-300/70 text-[#D97706] flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-[#271F16] text-base">Pemulihan Psikologis</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Memastikan korban mendapatkan pendampingan konseling kesehatan mental sedini mungkin
              untuk mencegah trauma berkepanjangan.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300/70 text-[#B45309] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-[#271F16] text-base">Perlindungan Saksi &amp; Korban</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Menghilangkan hambatan psikologis pelapor dengan sistem kode pelacakan unik tanpa harus
              mengunggah identitas pribadi.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card space-y-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-300/70 text-orange-700 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-[#271F16] text-base">Budaya Positif Sekolah</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Membangun komunitas sekolah yang suportif dan melatih siswa menjadi <em>upstander</em> yang
              berani menolak segala bentuk perundungan.
            </p>
          </div>
        </div>
      </section>

      {/* Komitmen Perlindungan Informasi (Warm Espresso-Gold Vault Glass) */}
      <section className="p-8 sm:p-10 rounded-3xl glass-panel-dark text-white space-y-6 shadow-2xl relative overflow-hidden">
        <div
          className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-yellow-400/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="flex items-center gap-3 relative z-10">
          <ShieldAlert className="w-7 h-7 text-[#FACC15]" />
          <h2 className="text-2xl font-extrabold">Komitmen Kerahasiaan &amp; Keamanan Informasi</h2>
        </div>

        <p className="text-sm text-stone-300 leading-relaxed relative z-10">
          RUANGAMAN menerapkan prinsip <strong className="text-[#FDE047]">Privacy by Design</strong>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-stone-200 relative z-10">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
            <span>Pilihan mode anonim murni: sistem tidak menyimpan nama dan kontak pelapor.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
            <span>Kode pelacakan unik ber-entropi tinggi mencegah tebakan atau enumerasi pihak ketiga.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
            <span>File lampiran bukti disimpan dalam storage privat terlindungi hak akses ketat.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
            <span>Pelacakan publik tidak pernah menampilkan nama korban atau kronologi mentah.</span>
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between relative z-10">
          <span className="text-xs text-stone-300">
            Punya informasi perundungan yang perlu ditangani segera?
          </span>
          <Link
            to="/lapor"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-xs btn-warm-gold"
          >
            <FileText className="w-4 h-4" />
            <span>Kirim Laporan Rahasia</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>
      </section>
    </div>
  );
};
