import {
    Typography,
    Stack,
    Dialog,
    DialogContent,
    DialogTitle,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import CatButton from 'src/components/design/CatButton';

interface PaymentConfirmationModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    onFailed: () => void;
    amount: number;
    projectTitle: string;
    currency: string;
    paymentUrl: string;
}

type Step = 'initial' | 'return' | 'confirm';

export default function PaymentConfirmationModal({
    open,
    onClose,
    onConfirm,
    onFailed,
    amount,
    projectTitle,
    currency,
    paymentUrl,
}: PaymentConfirmationModalProps) {
    const [step, setStep] = useState<Step>('initial');
    const { t } = useTranslation();

    useEffect(() => {
        if (open) {
            setStep('initial');
        }
    }, [open]);

    const handleRedirect = () => {
        window.open(paymentUrl, '_blank'); // Abre la URL de pago
        setStep('return'); // Esperamos al usuario volver
    };

    const handleUserReturnConfirm = () => {
        setStep('confirm');
    };

    const handleFinalConfirm = () => {
        onConfirm(); // Confirmación final: enviar al backend
        onClose();
    };

    const handleCancel = () => {
        onFailed(); // Cancelación: notificar al backend
        onClose();
    };

    const renderContent = () => {
        switch (step) {
            case 'initial':
                return (
                    <>
                        <DialogTitle>{t("payment.title")}</DialogTitle>
                        <DialogContent>
                            <Typography textAlign="center" gutterBottom>
                                <Trans
                                    i18nKey="payment.paymentAmountAndProject"
                                    values={{ currency, amount, projectTitle }}
                                    components={[<strong key="1" />, <strong key="3" />,<strong key="5" />]}
                                />
                            </Typography>
                            <Stack direction="row" spacing={2} mt={3} justifyContent="center">
                                <CatButton variant="contained" onClick={handleRedirect}>
                                    {t("payment.pay")}
                                </CatButton>
                                <CatButton variant="outlined" onClick={handleCancel}>
                                    {t("common.cancel")}
                                </CatButton>
                            </Stack>
                        </DialogContent>
                    </>
                );

            case 'return':
                return (
                    <>
                        <DialogTitle>{t("payment.paidCorrectly")}</DialogTitle>
                        <DialogContent>
                            <Typography textAlign="center" gutterBottom>
                                <Trans
                                    i18nKey="payment.confirmPaymentMessage"
                                    values={{ currency, amount, projectTitle }}
                                    components={[<strong key="1" />, <strong key="3" />, <strong key="5" />]}
                                />
                            </Typography>
                            <Stack direction="row" spacing={2} mt={3} justifyContent="center">
                                <CatButton variant="contained" onClick={handleUserReturnConfirm}>
                                    {t("common.yes")}
                                </CatButton>
                                <CatButton variant="outlined" onClick={handleCancel}>
                                    {t("common.no")}
                                </CatButton>
                            </Stack>
                        </DialogContent>
                    </>
                );

            case 'confirm':
                return (
                    <>
                        <DialogTitle>{t("payment.sure")}</DialogTitle>
                        <DialogContent>
                            <Typography textAlign="center" gutterBottom>
                                {t("payment.notifySystem")}
                            </Typography>
                            <Stack direction="row" spacing={2} mt={3} justifyContent="center">
                                <CatButton variant="contained" onClick={handleFinalConfirm}>
                                    {t("common.confirm")}
                                </CatButton>
                                <CatButton variant="outlined" onClick={handleCancel}>
                                    {t("common.cancel")}
                                </CatButton>
                            </Stack>
                        </DialogContent>
                    </>
                );
        }
    };

    return (
        <Dialog open={open} onClose={handleCancel} maxWidth="xs" fullWidth>
            {renderContent()}
        </Dialog>
    );
}
