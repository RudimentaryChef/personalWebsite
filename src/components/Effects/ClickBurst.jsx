import { useEffect, useState, useRef } from 'react';
import styles from './ClickBurst.module.css';

const PARTICLE_COUNT = 8;
const COLORS = ['#00ff00', '#4ecdc4', '#ffe66d', '#ff6b6b'];

export default function ClickBurst() {
  const [bursts, setBursts] = useState([]);
  const burstId = useRef(0);

  useEffect(() => {
    const handleClick = (e) => {
      const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
        const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
        const velocity = Math.random() * 50 + 30;
        return {
          id: i,
          angle,
          velocity,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          size: Math.random() * 6 + 4
        };
      });

      const newBurst = {
        id: burstId.current++,
        x: e.clientX,
        y: e.clientY,
        particles
      };

      setBursts((prev) => [...prev, newBurst]);

      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== newBurst.id));
      }, 600);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className={styles.container}>
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className={styles.burst}
          style={{ left: burst.x, top: burst.y }}
        >
          {burst.particles.map((particle) => (
            <div
              key={particle.id}
              className={styles.particle}
              style={{
                '--angle': particle.angle + 'rad',
                '--velocity': particle.velocity + 'px',
                '--color': particle.color,
                width: particle.size,
                height: particle.size
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
