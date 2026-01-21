import styles from './PixelCard.module.css';

export default function PixelCard({
  children,
  variant = 'default',
  glowColor,
  className = '',
  onClick
}) {
  const style = glowColor ? { '--glow-color': glowColor } : {};

  return (
    <div
      className={`${styles.card} ${styles[variant]} ${className}`}
      style={style}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className={styles.content}>
        {children}
      </div>
      <div className={styles.cornerTL}></div>
      <div className={styles.cornerTR}></div>
      <div className={styles.cornerBL}></div>
      <div className={styles.cornerBR}></div>
    </div>
  );
}
