import { useEffect, useRef, useState } from 'react';
import styles from './CursorTrail.module.css';

const TRAIL_LENGTH = 12;
const COLORS = ['#00ff00', '#4ecdc4', '#ffe66d', '#ff6b6b'];

export default function CursorTrail() {
  const [particles, setParticles] = useState([]);
  const particleId = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const newParticle = {
        id: particleId.current++,
        x: e.clientX,
        y: e.clientY,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: Math.random() * 4 + 2
      };

      setParticles((prev) => [...prev.slice(-TRAIL_LENGTH), newParticle]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const cleanup = setInterval(() => {
      setParticles((prev) => prev.slice(1));
    }, 50);

    return () => clearInterval(cleanup);
  }, []);

  return (
    <div className={styles.container}>
      {particles.map((particle, index) => (
        <div
          key={particle.id}
          className={styles.particle}
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            background: particle.color,
            opacity: (index + 1) / particles.length,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`
          }}
        />
      ))}
    </div>
  );
}
