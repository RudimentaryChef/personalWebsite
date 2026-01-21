import { useData } from '../../contexts/DataContext';
import styles from './Footer.module.css';

export default function Footer() {
  const { profile } = useData();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.copyright}>
            <span className={styles.symbol}>&copy;</span> {currentYear} {profile.name}
          </p>
          <p className={styles.tagline}>
            <span className={styles.cursor}>&gt;</span> Built with pixels and passion
          </p>
        </div>
        <div className={styles.links}>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
            [GitHub]
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={styles.link}>
            [LinkedIn]
          </a>
          <a href={`mailto:${profile.email}`} className={styles.link}>
            [Email]
          </a>
        </div>
      </div>
    </footer>
  );
}
