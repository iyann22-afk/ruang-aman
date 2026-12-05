import React, { useEffect, useState } from 'react';

// Import web component for dotlottie
import '@lottiefiles/dotlottie-wc';

interface LottieHeroProps {
  className?: string;
}

export const LottieHero: React.FC<LottieHeroProps> = ({ className = '' }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!window.customElements) {
      setHasError(true);
    }
  }, []);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Warm Golden Sunlit Glass Halo */}
      <div
        className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-yellow-300/45 via-amber-200/35 to-orange-200/20 blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-white/80 bg-white/35 backdrop-blur-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_20px_48px_-12px_rgba(217,119,6,0.22)] pointer-events-none"
        aria-hidden="true"
      />

      {!hasError ? (
        <div className="relative z-10 w-full h-full max-w-[360px] max-h-[360px] flex items-center justify-center">
          {/* dotlottie web component */}
          {/* @ts-ignore */}
          <dotlottie-wc
            src="https://lottie.host/8e31a19f-4ee6-48ec-99e2-45e3f41dc73d/kF63N0uB82.lottie"
            autoplay
            loop
            style={{ width: '100%', height: '100%' }}
            onError={() => setHasError(true)}
          />
        </div>
      ) : null}

      {/* Empathetic High-Fidelity Warm Gold Vector Fallback */}
      {hasError && (
        <div className="relative z-10 w-full h-full max-w-[340px] max-h-[340px] flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
          <div className="relative w-44 h-44 mb-3">
            <div className="absolute inset-0 rounded-full bg-yellow-200/80 opacity-75 blur-xl animate-pulse"></div>

            <svg
              className="relative w-full h-full drop-shadow-md"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M60 12L96 26C96 66 60 98 60 98C60 98 24 66 24 26L60 12Z"
                fill="#FEF9C3"
                stroke="#D97706"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M60 25L84 35C84 65 60 88 60 88C60 88 36 65 36 35L60 25Z"
                fill="#FDE047"
                opacity="0.55"
              />
              <path
                d="M60 42C54 36 44 38 41 46C38 54 45 64 60 74C75 64 82 54 79 46C76 38 66 36 60 42Z"
                fill="#D97706"
              />
              <circle cx="48" cy="85" r="4" fill="#271F16" opacity="0.3" />
              <circle cx="60" cy="87" r="4" fill="#271F16" opacity="0.3" />
              <circle cx="72" cy="85" r="4" fill="#271F16" opacity="0.3" />
            </svg>
          </div>
          <p className="text-sm font-bold text-[#271F16]">Ruang Perlindungan Siswa</p>
          <p className="text-xs text-stone-600 mt-1">
            Setiap suara Anda berharga, didengar, dan dilindungi secara rahasia.
          </p>
        </div>
      )}
    </div>
  );
};
