import { useState, useEffect } from 'react';
import styles from './Hero.module.css';
import PixelButton from '../UI/PixelButton';

const titles = [
  'ML Engineer',
  'NLP Researcher',
  'Full Stack Developer',
  'Georgia Tech CS'
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.greeting}>
          <span className={styles.bracket}>&lt;</span>
          Hello, World!
          <span className={styles.bracket}>/&gt;</span>
        </div>

        <h1 className={styles.name}>
          Adi Krish
        </h1>

        <div className={styles.titleWrapper}>
          <span className={styles.prompt}>&gt; </span>
          <span className={styles.title}>{displayText}</span>
          <span className={styles.cursor}>_</span>
        </div>

        <p className={styles.description}>
          CS @ Georgia Tech | Meta ML Intern | Building AI systems
          that generate real-world impact
        </p>

        <div className={styles.buttons}>
          <PixelButton variant="primary" size="large" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
            View Projects
          </PixelButton>
          <PixelButton variant="accent" size="large" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            Contact Me
          </PixelButton>
        </div>

        <div className={styles.hint}>
          <span className={styles.hintText}>Scroll to explore</span>
          <div className={styles.scrollIndicator}>
            <span className={styles.arrow}>v</span>
            <span className={styles.arrow}>v</span>
            <span className={styles.arrow}>v</span>
          </div>
        </div>
      </div>

      <div className={styles.decoration}>
        <div className={styles.pixelArt}>
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className={styles.pixel}
              style={{
                animationDelay: `${i * 0.1}s`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
