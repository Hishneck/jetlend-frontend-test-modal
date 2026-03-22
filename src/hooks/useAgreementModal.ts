import { useCallback, useEffect, useState } from "react";
import { useCountdown } from "./useCountdown";
import type { UseAgreementModalReturn } from "../components/AgreementModal/types";

export const useAgreementModal = (): UseAgreementModalReturn => {
    const [isOpen, setIsOpen] = useState(false);
    const [hasAgreed, setHasAgreed] = useState(false);
    const { countdown, start, reset, stop } = useCountdown();

    useEffect(() => {
        if (isOpen) {
            start(5);
        } else {
            stop();
        }
    }, [isOpen, start, stop]);

    const openModal = useCallback(() => {
        reset();
        setIsOpen(true);
    }, [reset]);

    const closeModal = useCallback(() => {
        setIsOpen(false);
    }, []);

    const handleConfirm = useCallback(() => {
        setHasAgreed(true);
        closeModal();
    }, [closeModal]);

    const resetAgreement = useCallback(() => {
        setHasAgreed(false);
    }, []);

    return {
        isOpen,
        hasAgreed,
        countdown,
        openModal,
        closeModal,
        handleConfirm,
        resetAgreement,
    };
};