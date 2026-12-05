import React, { useEffect, useRef } from 'react';
import VanillaTilt, { TiltVanillaElement } from 'vanilla-tilt';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  className?: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  maxTilt = 8,
  className = '',
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current as TiltVanillaElement | null;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (el && !prefersReducedMotion) {
      VanillaTilt.init(el, {
        max: maxTilt,
        speed: 450,
        glare: true,
        'max-glare': 0.24,
        scale: 1.025,
        perspective: 1100,
        gyroscope: true,
      });
    }

    return () => {
      if (el && el.vanillaTilt) {
        el.vanillaTilt.destroy();
      }
    };
  }, [maxTilt]);

  return (
    <div ref={cardRef} className={`transform-gpu preserve-3d ${className}`} {...props}>
      {children}
    </div>
  );
};
