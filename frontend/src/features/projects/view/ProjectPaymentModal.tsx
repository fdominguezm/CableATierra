import { InputAdornment, Stack, TextField, Typography } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Dispatch, SetStateAction, useState } from 'react'
import { useTranslation } from 'react-i18next'
import CatButton from 'src/components/design/CatButton'
import CatModal from 'src/components/design/CatModal'
import CatPaymentButton from 'src/features/payment/CatPaymentButton'
import Project from 'src/models/Project'
import { useProjectService } from 'src/services/useProjectService'

interface ProjectPaymentModalProps {
    project: Project
    open: boolean
    onClose: () => void
    openSnackbar: Dispatch<SetStateAction<boolean>>
}

export default function ProjectPaymentModal({ project, open, onClose, openSnackbar }: ProjectPaymentModalProps) {

    const queryClient = useQueryClient();
    const projectService = useProjectService();

    const [action, setAction] = useState<null | 'confirm'>(null);
    const [amount, setAmount] = useState<string>("");
    const [amountHasError, setAmountHasError] = useState<boolean>(false);


    const { t } = useTranslation();




    const paymentMutation = useMutation({
        mutationFn: async () => projectService.addPayment(project!.id, Number(amount)),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["project", "payment", project?.id] });
            openSnackbar(true);
        }
    })

    const handleConfirm = () => {
        paymentMutation.mutate()
        setAction(null);
        onClose();
    };

    const handleCancel = () => {
        setAction(null);
    };

    const handleClose = () => {
        setAction(null);
        onClose();
    };

    const validate = () => {
        if (amount === "" || isNaN(Number(amount)) || Number(amount) <= 0) {
            setAmountHasError(true);
            return;
        }
        setAmountHasError(false);
        setAction('confirm');
    };

    return (
        <CatModal
            open={open}
            onClose={handleClose}
            sx={{
                position: 'absolute' as const,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                maxWidth: 400,
                px: 4,
                py: 3,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
        >
            {!action ? (
                <>
                    <Typography variant="h6" textAlign="center" gutterBottom>
                        {t('payment.description')}
                    </Typography>
                    <Typography
                        variant="h5"
                        color="primary"
                        textAlign="center"
                        gutterBottom
                    >
                        {project.title}
                    </Typography>

                    <TextField
                        id="minAmount"
                        name="minAmount"
                        placeholder={t('payment.amount')}
                        variant="outlined"
                        onChange={(e) => {
                            // Only allow integers
                            if (e.target.value === "" || /^[0-9]+$/.test(e.target.value)) {
                                setAmount(e.target.value);
                            }
                        }}
                        value={amount}
                        error={amountHasError}
                        // helperText={}
                        sx={{ width: "45%" }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">{project.currency}</InputAdornment>
                                ),
                            },
                        }}
                    />
                    <Stack direction="row" spacing={2} mt={3}>
                        <CatButton
                            variant="contained"
                            onClick={() => validate()}
                        >
                            {t('payment.pay')}
                        </CatButton>
                        <CatButton
                            variant="outlined"
                            onClick={handleClose}
                        >
                            {t('payment.cancel')}
                        </CatButton>
                    </Stack>
                </>
            ) : (
                <>

                    <Typography variant="h6" textAlign="center" gutterBottom>
                        {t("payment.confirmation")}{project.currency} {amount}
                    </Typography>
                    <Stack direction="row" spacing={2} mt={3}>
                        <CatButton
                            variant="contained"
                            onClick={handleConfirm}
                        >
                            {t("common.yes")}
                        </CatButton>
                        <CatPaymentButton />
                        <CatButton
                            variant="outlined"
                            onClick={handleCancel}
                        >
                            {t("common.no")}
                        </CatButton>
                    </Stack>
                </>
            )}
        </CatModal>
    );
}
