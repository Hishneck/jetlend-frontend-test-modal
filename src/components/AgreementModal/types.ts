export interface AgreementModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    countdown: number;
}

export interface UseAgreementModalReturn {
    isOpen: boolean;
    hasAgreed: boolean;
    countdown: number;
    openModal: () => void;
    closeModal: () => void;
    handleConfirm: () => void;
    resetAgreement: () => void;
}