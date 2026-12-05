import React, { useEffect, useRef } from 'react';

interface ParallaxLayerProps {
  children: React.ReactNode;
  /** Vertical scroll parallax multiplier (e.g., -0.12 floats upward, 0.12 lags downward) */
  speed?: number;
  /** Pointer X/Y parallax offset in px (e.g., 14 moves up to +-14px with cursor) */
  mouseFactor?: number;
  className?: string;
}

/**
 * GPU-accelerated 3D Parallax Layer (Scroll + Pointer Depth)
 * Uses requestAnimationFrame & linear interpolation without React re-renders.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  speed = -0.06,
  mouseFactor = 12,
  className = '',
}) => {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollY = window.scrollY;

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx * mouseFactor;
      targetY = ny * mouseFactor;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      const scrollOffset = Math.max(-90, Math.min(90, scrollY * speed));
      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${(currentY + scrollOffset).toFixed(2)}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [speed, mouseFactor]);

  return (
    <div ref={layerRef} className={`will-change-transform transform-gpu ${className}`}>
      {children}
    </div>
  );
};

/**
 * Global Multi-Plane Frosted Glass & Sunlit Parallax Scene
 * Creates tangible spatial depth behind all Glassmorphism UI panels.
 */
export const ParallaxBackdrop: React.FC = () => {
  const farPlaneRef = useRef<HTMLDivElement>(null);
  const midPlaneRef = useRef<HTMLDivElement>(null);
  const nearPlaneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let rafId = 0;
    let mx = 0;
    let my = 0;
    let cx = 0;
    let cy = 0;
    let sy = window.scrollY;

    const handleMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      sy = window.scrollY;
    };

    const animate = () => {
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;

      if (farPlaneRef.current) {
        farPlaneRef.current.style.transform = `translate3d(${(cx * -14).toFixed(1)}px, ${(cy * -14 - sy * 0.06).toFixed(1)}px, 0)`;
      }
      if (midPlaneRef.current) {
        midPlaneRef.current.style.transform = `translate3d(${(cx * 24).toFixed(1)}px, ${(cy * 20 - sy * 0.13).toFixed(1)}px, 0)`;
      }
      if (nearPlaneRef.current) {
        nearPlaneRef.current.style.transform = `translate3d(${(cx * -34).toFixed(1)}px, ${(cy * -28 - sy * 0.2).toFixed(1)}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouse, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden" aria-hidden="true">
      {/* Plane 1: Far Sunlit Architectural Rings */}
      <div ref={farPlaneRef} className="absolute inset-0 will-change-transform">
        <div className="absolute -top-32 right-[12%] w-[520px] h-[520px] rounded-full border border-amber-400/20 bg-gradient-to-br from-yellow-200/25 via-amber-100/10 to-transparent" />
        <div className="absolute top-[42%] -left-36 w-[460px] h-[460px] rounded-full border border-yellow-500/15 bg-gradient-to-tr from-amber-200/20 to-transparent" />
      </div>

      {/* Plane 2: Mid Floating Frosted Glass Prisms */}
      <div ref={midPlaneRef} className="absolute inset-0 will-change-transform">
        <div className="hidden md:block absolute top-[16%] left-[6%] w-24 h-24 rounded-3xl rotate-12 glass-prism opacity-70" />
        <div className="hidden lg:block absolute top-[58%] right-[7%] w-32 h-32 rounded-full glass-prism opacity-65" />
        <div className="hidden md:block absolute top-[88%] left-[18%] w-20 h-20 rounded-2xl -rotate-12 glass-prism opacity-55" />
      </div>

      {/* Plane 3: Near Luminous Golden Orbs */}
      <div ref={nearPlaneRef} className="absolute inset-0 will-change-transform">
        <div className="hidden lg:block absolute top-[28%] right-[18%] w-12 h-12 rounded-2xl rotate-45 glass-prism opacity-60" />
        <div className="hidden sm:block absolute top-[72%] left-[8%] w-14 h-14 rounded-full bg-gradient-to-br from-yellow-300/35 to-amber-500/15 backdrop-blur-md border border-white/70 shadow-lg" />
      </div>
    </div>
  );
};
