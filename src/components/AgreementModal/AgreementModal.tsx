import React from 'react';
import styles from './AgreementModal.module.css';
import type { AgreementModalProps } from './types';

export const AgreementModal: React.FC<AgreementModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  countdown,
}) => {
  const isConfirmDisabled = countdown > 0;

  const getConfirmButtonText = () => {
    return countdown > 0 ? `Подтвердить (${countdown})` : 'Подтвердить';
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className={`${styles.overlay} ${styles.isActive}`}
      onClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      tabIndex={-1}
    >
      <div className={styles.modal}>
        <header className={styles.header}>
          <h2 id="modal-title" className={styles.title}>
            Согласие с правилами
          </h2>
          <button
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Закрыть"
            type="button"
          >
            ×
          </button>
        </header>

        <div className={styles.body}>
          <p>
            Для данной функции применяются особые условия и правила пользования,
            их необходимо подтвердить, нажав на кнопку Подтвердить
          </p>
        </div>

        <footer className={styles.footer}>
          <button
            onClick={onClose}
            className={`${styles.button} ${styles.buttonSecondary}`}
            type="button"
          >
            Отмена
          </button>
          <button
            onClick={onConfirm}
            className={`${styles.button} ${styles.buttonPrimary}`}
            disabled={isConfirmDisabled}
            type="button"
          >
            {getConfirmButtonText()}
          </button>
        </footer>
      </div>
    </div>
  );
};