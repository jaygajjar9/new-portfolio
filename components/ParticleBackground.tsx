import React, { useEffect, useState, useMemo } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim'; // or loadFull for all features
import type { ISourceOptions } from '@tsparticles/engine';

const ParticleBackground: React.FC = () => {
  const [init, setInit] = useState(false);

  // Initialize the tsParticles engine on mount
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      // This loads the slim version of tsParticles
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  // Your particle configuration
  const options: ISourceOptions = useMemo(
    () => ({
      // fullScreen is set to true to cover the whole viewport
      fullScreen: {
        enable: true,
        zIndex: 0, // Keep it at zIndex 0, similar to your original component
      },
      background: {
        color: {
          value: '#0d1117', // Very dark background, matching your original
        },
      },
      particles: {
        number: {
          value: 200,
          density: {
            enable: true,
            value_area: 800,
          },
        },
        color: {
          value: '#38bdf8',
        },
        shape: {
          type: 'circle',
        },
        opacity: {
          value: 0.5,
          random: true,
        },
        size: {
            // Note: tsParticles uses a value object for min/max size
            value: { min: 1, max: 3 },
            random: true,
        },
        links: {
          enable: false,
        },
        move: {
          enable: true,
          speed: 2,
          direction: 'none',
          random: true,
          straight: false,
          outModes: {
            default: 'bounce',
          },
          gravity: {
            enable: false,
          },
        },
      },
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: 'bubble',
          },
          onClick: {
            enable: true,
            mode: 'push',
          },
          resize: true,
        },
        modes: {
          bubble: {
            distance: 150,
            size: 6,
            duration: 2,
            opacity: 0.5, // Note: Added opacity as a good practice for bubble
          },
          push: {
            quantity: 4,
          },
        },
      },
      retina_detect: true,
    }),
    [],
  );

  // Render the Particles component only after initialization
  if (init) {
    return <Particles id="tsparticles" options={options} />;
  }

  return null;
};

export default ParticleBackground;