import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.copyright}>
            <span className={styles.symbol}>&copy;</span> {currentYear} Adi Krish
          </p>
          <p className={styles.tagline}>
            <span className={styles.cursor}>&gt;</span> Built with pixels and passion
          </p>
        </div>
        <div className={styles.links}>
          <a href="https://github.com/RudimentaryChef" target="_blank" rel="noopener noreferrer" className={styles.link}>
            [GitHub]
          </a>
          <a href="https://linkedin.com/in/adikrish1" target="_blank" rel="noopener noreferrer" className={styles.link}>
            [LinkedIn]
          </a>
          <a href="mailto:adikrish6824@gmail.com" className={styles.link}>
            [Email]
          </a>
        </div>
      </div>
    </footer>
  );
}
