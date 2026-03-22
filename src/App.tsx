import React from 'react';
import { AgreementModal } from './components/AgreementModal/AgreementModal';
import { useAgreementModal } from './hooks/useAgreementModal';
import styles from './App.module.css';

const App: React.FC = () => {
  const { 
    isOpen, 
    hasAgreed, 
    countdown,
    openModal, 
    closeModal, 
    handleConfirm,
    resetAgreement,
  } = useAgreementModal();

  const handleActionClick = () => {
    if (hasAgreed) {
      performAction();
    } else {
      openModal();
    }
  };

  const performAction = () => {
    setTimeout(() => {
      alert('Действие выполнено');
    }, 10);
  };

  const onModalConfirm = () => {
    handleConfirm();
    performAction();
  };

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <button 
          onClick={handleActionClick} 
          className={styles.triggerButton}
          type="button"
        >
          Выполнить действие
        </button>

        {/* Кнопка для сброса состояния (для тестирования) */}
        {hasAgreed && (
          <button 
            onClick={resetAgreement} 
            className={styles.resetButton}
            type="button"
          >
            Сбросить согласие
          </button>
        )}

        <div className={styles.status}>
          Статус: {hasAgreed ? 'Согласие подтверждено' : 'Требуется подтверждение'}
        </div>

        <AgreementModal
          isOpen={isOpen}
          onClose={closeModal}
          onConfirm={onModalConfirm}
          countdown={countdown}
        />
      </div>
    </div>
  );
};

export default App;