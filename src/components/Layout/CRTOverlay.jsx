import { useEffect, useState } from 'react';
import styles from './CRTOverlay.module.css';

export default function CRTOverlay() {
  const [flicker, setFlicker] = useState(false);

  useEffect(() => {
    const flickerInterval = setInterval(() => {
      if (Math.random() > 0.97) {
        setFlicker(true);
        setTimeout(() => setFlicker(false), 50);
      }
    }, 100);

    return () => clearInterval(flickerInterval);
  }, []);

  return (
    <div className={`${styles.crtOverlay} ${flicker ? styles.flicker : ''}`}>
      <div className={styles.scanlines}></div>
      <div className={styles.vignette}></div>
    </div>
  );
}
