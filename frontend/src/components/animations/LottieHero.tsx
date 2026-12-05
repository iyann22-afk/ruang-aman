import React from 'react';

interface LottieHeroProps {
  className?: string;
}

export const LottieHero: React.FC<LottieHeroProps> = ({ className = '' }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Warm Golden Sunlit Glass Halo */}
      <div
        className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-yellow-300/50 via-amber-200/40 to-orange-200/20 blur-2xl pointer-events-none animate-pulse"
        aria-hidden="true"
      />
      <div
        className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-white/85 bg-white/40 backdrop-blur-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_20px_48px_-12px_rgba(217,119,6,0.24)] pointer-events-none"
        aria-hidden="true"
      />

      {/* High-Fidelity Animated Warm Gold Sanctuary Shield */}
      <div className="relative z-10 w-full h-full max-w-[330px] max-h-[330px] flex flex-col items-center justify-center p-6 text-center animate-float-slow">
        <div className="relative w-44 h-44 sm:w-48 sm:h-48 mb-2">
          <div className="absolute inset-2 rounded-full bg-yellow-200/75 blur-xl"></div>
          <svg
            className="relative w-full h-full drop-shadow-[0_14px_24px_rgba(180,83,9,0.25)]"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="heroShieldOuter" x1="15%" y1="10%" x2="85%" y2="90%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="50%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id="heroShieldInner" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="heroHeart" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#451A03" />
                <stop offset="100%" stopColor="#271F16" />
              </linearGradient>
            </defs>
            <path
              d="M60 10L98 25C98 67 60 102 60 102C60 102 22 67 22 25L60 10Z"
              fill="url(#heroShieldOuter)"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M60 22L87 33C87 64 60 90 60 90C60 90 33 64 33 33L60 22Z"
              fill="url(#heroShieldInner)"
            />
            <path
              d="M60 44C54 37 43 39 40 48C37 56 45 67 60 77C75 67 83 56 80 48C77 39 66 37 60 44Z"
              fill="url(#heroHeart)"
            />
            <circle cx="60" cy="32" r="3.5" fill="#D97706" />
          </svg>
        </div>
        <p className="text-sm font-extrabold text-[#271F16]">Ruang Perlindungan Siswa</p>
        <p className="text-[11px] text-stone-600 mt-0.5 max-w-[210px]">
          Setiap suara Anda berharga, didengar, dan dilindungi secara rahasia.
        </p>
      </div>
    </div>
  );
};
