import React from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle,
  FileText,
  Lock,
  MessageSquare,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { LottieHero } from '../../components/animations/LottieHero.js';
import { TiltCard } from '../../components/animations/TiltCard.js';
import { ParallaxLayer } from '../../components/animations/ParallaxScene.js';

export const Beranda: React.FC = () => {
  return (
    <div className="space-y-16 md:space-y-24">
      {/* 1. Hero Greeting Banner with Multi-Layer Parallax Depth Stage */}
      <section className="relative overflow-hidden rounded-[2rem] glass-panel p-6 sm:p-10 lg:p-14">
        {/* Decorative Ambient Glass Glows inside Hero */}
        <div
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-yellow-300/45 via-amber-300/20 to-transparent blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-gradient-to-tr from-amber-200/40 to-transparent blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-yellow-200/70 text-amber-950 border border-yellow-400/60 backdrop-blur-md shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Safe Space Digital Ramah Siswa</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#271F16] tracking-tight leading-[1.15]">
              Selamat Datang di{' '}
              <span className="bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#F59E0B] bg-clip-text text-transparent">
                RUANGAMAN
              </span>
              . Suara Anda Terlindungi.
            </h1>

            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl">
              Platform resmi pelaporan dan pendampingan kasus perundungan serta kekerasan di
              lingkungan pendidikan. Anda dapat melapor secara <strong className="text-[#271F16]">100% Anonim</strong> tanpa
              takut akan intimidasi atau balas dendam.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/lapor"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-extrabold text-base btn-warm-gold focus:outline-hidden"
              >
                <FileText className="w-5 h-5" />
                <span>Buat Laporan Sekarang</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>

              <Link
                to="/lacak"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-base text-[#271F16] bg-white/75 hover:bg-white/95 backdrop-blur-md border border-amber-300/70 hover:border-amber-400 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all focus:outline-hidden"
              >
                <Search className="w-5 h-5 text-[#D97706]" />
                <span>Lacak Status Laporan</span>
              </Link>
            </div>

            {/* Micro Privacy Assurance Pills */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-stone-600 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-subcard font-semibold">
                <Lock className="w-3.5 h-3.5 text-[#D97706]" />
                Kode Rahasia Unik
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-subcard font-semibold">
                <UserCheck className="w-3.5 h-3.5 text-[#D97706]" />
                Opsi Tanpa Nama (Anonim)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-subcard font-semibold">
                <Shield className="w-3.5 h-3.5 text-[#D97706]" />
                Didampingi Guru BK
              </span>
            </div>
          </div>

          {/* Right Interactive 3D Parallax Glass Stage */}
          <div className="lg:col-span-5 relative flex justify-center items-center py-4">
            {/* Floating Parallax Badge Top-Right */}
            <ParallaxLayer
              speed={-0.11}
              mouseFactor={20}
              className="hidden sm:block absolute -top-2 right-0 lg:-right-2 z-20"
            >
              <div className="px-3.5 py-2.5 rounded-2xl glass-card flex items-center gap-2.5 shadow-lg">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FDE047] to-[#F59E0B] flex items-center justify-center text-[#271F16] shadow-xs">
                  <Lock className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-extrabold text-[#271F16] leading-tight">100% Anonim</p>
                  <p className="text-[10px] text-stone-500">Privasi Terlindungi</p>
                </div>
              </div>
            </ParallaxLayer>

            {/* Center Parallax Hero Illustration */}
            <ParallaxLayer speed={-0.05} mouseFactor={10} className="w-full flex justify-center">
              <LottieHero className="w-full max-w-sm" />
            </ParallaxLayer>

            {/* Floating Parallax Badge Bottom-Left */}
            <ParallaxLayer
              speed={0.08}
              mouseFactor={-18}
              className="hidden sm:block absolute -bottom-2 left-0 lg:-left-4 z-20"
            >
              <div className="px-3.5 py-2.5 rounded-2xl glass-card flex items-center gap-2.5 shadow-lg">
                <div className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-300/70 flex items-center justify-center text-[#D97706]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-extrabold text-[#271F16] leading-tight">Satgas &amp; Guru BK</p>
                  <p className="text-[10px] text-stone-500">Respon Empatik &amp; Aman</p>
                </div>
              </div>
            </ParallaxLayer>
          </div>
        </div>
      </section>

      {/* 2. Empat Kartu Utama Beranda dengan 3D Tilt & Liquid Glass */}
      <section className="space-y-8">
        <ParallaxLayer speed={-0.03} mouseFactor={5}>
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#B45309]">
              Ekosistem Ruang Aman
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#271F16]">
              Empat Layanan Perlindungan Terpadu
            </h2>
            <p className="text-sm text-stone-600">
              Akses langsung ke seluruh fitur perlindungan siswa dengan interaksi 3D responsif
            </p>
          </div>
        </ParallaxLayer>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Lapor Cepat (Anonim) */}
          <TiltCard className="h-full">
            <Link
              to="/lapor"
              className="flex flex-col h-full p-6 rounded-3xl glass-card group cursor-pointer preserve-3d"
            >
              <div className="pop-z-md w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FDE047] via-[#FACC15] to-[#F59E0B] text-[#271F16] flex items-center justify-center mb-5 shadow-md shadow-amber-500/25 border border-white/80 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="pop-z-sm text-lg font-extrabold text-[#271F16] mb-2 group-hover:text-[#B45309] transition-colors">
                Lapor Cepat (Anonim)
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed flex-1 mb-4">
                Kirimkan kronologi insiden perundungan atau kekerasan secara rahasia tanpa perlu
                mendaftarkan akun identitas diri.
              </p>
              <div className="inline-flex items-center text-xs font-extrabold text-[#B45309] group-hover:translate-x-1 transition-transform">
                <span>Isi Formulir Laporan</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          </TiltCard>

          {/* Card 2: Jadwal Konseling BK */}
          <TiltCard className="h-full">
            <Link
              to="/pendampingan"
              className="flex flex-col h-full p-6 rounded-3xl glass-card group cursor-pointer preserve-3d"
            >
              <div className="pop-z-md w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FBBF24] to-[#D97706] text-white flex items-center justify-center mb-5 shadow-md shadow-amber-600/25 border border-white/60 group-hover:scale-110 transition-transform">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <h3 className="pop-z-sm text-lg font-extrabold text-[#271F16] mb-2 group-hover:text-[#B45309] transition-colors">
                Jadwal Konseling BK
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed flex-1 mb-4">
                Pilih sesi konsultasi empat mata dengan konselor dan Guru BK sekolah secara tatap
                muka atau daring yang menjamin kerahasiaan.
              </p>
              <div className="inline-flex items-center text-xs font-extrabold text-[#B45309] group-hover:translate-x-1 transition-transform">
                <span>Reservasi Jadwal</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          </TiltCard>

          {/* Card 3: Materi Edukasi (LMS) */}
          <TiltCard className="h-full">
            <Link
              to="/edukasi"
              className="flex flex-col h-full p-6 rounded-3xl glass-card group cursor-pointer preserve-3d"
            >
              <div className="pop-z-md w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center mb-5 shadow-md shadow-orange-500/25 border border-white/60 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="pop-z-sm text-lg font-extrabold text-[#271F16] mb-2 group-hover:text-[#B45309] transition-colors">
                Materi Edukasi (LMS)
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed flex-1 mb-4">
                Pelajari definisi, bentuk-bentuk cyberbullying, bahaya jejak digital, serta panduan
                menjadi upstander yang berani membela teman.
              </p>
              <div className="inline-flex items-center text-xs font-extrabold text-[#B45309] group-hover:translate-x-1 transition-transform">
                <span>Buka Modul Edukasi</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          </TiltCard>

          {/* Card 4: Status Laporan */}
          <TiltCard className="h-full">
            <Link
              to="/lacak"
              className="flex flex-col h-full p-6 rounded-3xl glass-card group cursor-pointer preserve-3d"
            >
              <div className="pop-z-md w-12 h-12 rounded-2xl bg-gradient-to-br from-[#271F16] to-[#443627] text-[#FACC15] flex items-center justify-center mb-5 shadow-md shadow-stone-900/20 border border-yellow-300/30 group-hover:scale-110 transition-transform">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="pop-z-sm text-lg font-extrabold text-[#271F16] mb-2 group-hover:text-[#B45309] transition-colors">
                Status Laporan
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed flex-1 mb-4">
                Pantau proses verifikasi dan tindak lanjut kasus Anda secara real-time hanya dengan
                memasukkan kode tracking unik.
              </p>
              <div className="inline-flex items-center text-xs font-extrabold text-[#B45309] group-hover:translate-x-1 transition-transform">
                <span>Periksa Progres Laporan</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          </TiltCard>
        </div>
      </section>

      {/* 3. Cara Kerja Aplikasi RUANGAMAN */}
      <section className="rounded-[2rem] glass-panel p-8 sm:p-12 space-y-10 relative overflow-hidden">
        <div className="text-center max-w-xl mx-auto space-y-2 relative z-10">
          <span className="text-xs font-extrabold text-[#B45309] uppercase tracking-wider">
            Alur Penanganan Transparan
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#271F16]">
            Bagaimana RUANGAMAN Bekerja?
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Empat langkah mudah dan terlindungi mulai dari pelaporan hingga tuntasnya mediasi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {[
            {
              num: '1',
              title: 'Tulis Laporan',
              desc: 'Pilih kategori kejadian, ceritakan kronologi secara jujur, dan pilih mode Anonim jika Anda ingin identitas disamarkan.',
            },
            {
              num: '2',
              title: 'Dapatkan Kode Tracking',
              desc: 'Sistem akan menghasilkan kode pelacakan acak unik ber-entropi tinggi (misal: RA-2026-F9X2K1). Simpan kode ini secara privat.',
            },
            {
              num: '3',
              title: 'Telaah Satgas & Konselor',
              desc: 'Tim Satgas Sekolah dan Guru BK menelaah bukti laporan, memeriksa lokasi, dan merumuskan langkah perlindungan terbaik.',
            },
            {
              num: '4',
              title: 'Tindak Lanjut & Pemulihan',
              desc: 'Sesi konseling pemulihan psikologis korban dilaksanakan, serta mediasi tertutup bagi pelaku demi menciptakan keadilan restoratif.',
            },
          ].map((step) => (
            <div
              key={step.num}
              className="relative p-6 rounded-2xl glass-card space-y-3"
            >
              <span className="w-9 h-9 rounded-xl btn-warm-gold font-black text-sm flex items-center justify-center">
                {step.num}
              </span>
              <h4 className="font-extrabold text-[#271F16] text-base">{step.title}</h4>
              <p className="text-xs text-stone-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Komitmen Kerahasiaan & Privasi */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TiltCard maxTilt={5}>
          <div className="h-full p-6 rounded-3xl glass-card space-y-3 border-l-4 border-l-[#F59E0B]">
            <div className="flex items-center gap-2 text-[#B45309] font-extrabold text-sm">
              <ShieldCheck className="w-5 h-5 text-[#D97706]" />
              <span>Kerahasiaan Tertinggi</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Data laporan Anda hanya dibuka di hadapan petugas Satgas Anti-Kekerasan dan Guru BK yang
              terikat sumpah kode etik kerahasiaan bimbingan konseling.
            </p>
          </div>
        </TiltCard>

        <TiltCard maxTilt={5}>
          <div className="h-full p-6 rounded-3xl glass-card space-y-3 border-l-4 border-l-[#EAB308]">
            <div className="flex items-center gap-2 text-amber-800 font-extrabold text-sm">
              <CheckCircle className="w-5 h-5 text-[#EAB308]" />
              <span>Bebas Intimidasi Balasan</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Pelapor dilindungi oleh SOP Perlindungan Korban &amp; Saksi Sekolah. Pihak sekolah
              berkewajiban menjamin tidak adanya sanksi atau perlakuan diskriminatif.
            </p>
          </div>
        </TiltCard>

        <TiltCard maxTilt={5}>
          <div className="h-full p-6 rounded-3xl glass-card space-y-3 border-l-4 border-l-[#D97706]">
            <div className="flex items-center gap-2 text-[#271F16] font-extrabold text-sm">
              <MessageSquare className="w-5 h-5 text-[#D97706]" />
              <span>Pendampingan Empatik</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Kami tidak hanya menyelesaikan perselisihan, melainkan mendampingi pemulihan trauma
              mental korban hingga rasa percaya diri di sekolah kembali pulih.
            </p>
          </div>
        </TiltCard>
      </section>
    </div>
  );
};
