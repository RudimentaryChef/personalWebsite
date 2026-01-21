import { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import styles from './Navbar.module.css';

const navItems = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EXP', href: '#experience' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar({ onArcadeClick, arcadeUnlocked }) {
  const { profile } = useData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const initials = profile.name?.split(' ').map(n => n[0]).join('') || 'AK';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href="#home" className={styles.logo}>
          <span className={styles.bracket}>[</span>
          <span className={styles.logoText}>{initials}</span>
          <span className={styles.bracket}>]</span>
        </a>

        <button
          className={styles.mobileToggle}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={styles.hamburger}></span>
        </button>

        <ul className={`${styles.navLinks} ${isMobileMenuOpen ? styles.open : ''}`}>
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={styles.navLink}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          {arcadeUnlocked && (
            <li>
              <button
                onClick={onArcadeClick}
                className={`${styles.navLink} ${styles.arcadeBtn}`}
              >
                ARCADE
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
