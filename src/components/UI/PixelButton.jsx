import styles from './PixelButton.module.css';

export default function PixelButton({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  type = 'button',
  className = ''
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
    >
      <span className={styles.text}>{children}</span>
      <span className={styles.shadow}></span>
    </button>
  );
}
