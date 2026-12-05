import React, { useEffect, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadBasic } from '@tsparticles/basic';

export const ParticlesBackground: React.FC = () => {
  const [init, setInit] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);

    initParticlesEngine(async (engine) => {
      await loadBasic(engine);
    }).then(() => {
      setInit(true);
    });

    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  if (prefersReducedMotion || !init) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden opacity-70">
      <Particles
        id="tsparticles"
        options={{
          fpsLimit: 60,
          particles: {
            number: {
              value: 30,
              density: {
                enable: true,
                width: 850,
                height: 850,
              },
            },
            color: {
              value: ['#FACC15', '#F59E0B', '#D97706', '#FDE047'],
            },
            shape: {
              type: 'circle',
            },
            opacity: {
              value: { min: 0.16, max: 0.45 },
            },
            size: {
              value: { min: 2, max: 5.5 },
            },
            move: {
              enable: true,
              speed: 0.7,
              direction: 'none',
              random: true,
              straight: false,
              outModes: {
                default: 'out',
              },
            },
          },
          interactivity: {
            events: {
              onHover: {
                enable: true,
                mode: 'bubble',
              },
            },
            modes: {
              bubble: {
                distance: 130,
                size: 7.5,
                duration: 2,
                opacity: 0.85,
              },
            },
          },
          detectRetina: true,
        }}
      />
    </div>
  );
};
