import { useEffect, useCallback } from 'react';
import styles from './GameModal.module.css';
import PixelButton from './PixelButton';

export default function GameModal({
  isOpen,
  onClose,
  title,
  children
}) {
  const handleEscape = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            X
          </button>
        </div>
        <div className={styles.content}>
          {children}
        </div>
        <div className={styles.footer}>
          <PixelButton variant="secondary" size="small" onClick={onClose}>
            EXIT GAME
          </PixelButton>
        </div>
        <div className={styles.scanlines}></div>
      </div>
    </div>
  );
}
