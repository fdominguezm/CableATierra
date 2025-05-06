import { Stack, Typography } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import CatButton from 'src/components/design/CatButton'
import CatModal from 'src/components/design/CatModal'
import Project from 'src/models/Project'
import { useProjectService } from 'src/services/useProjectService'

interface ProjectPaymentModalProps {
    project: Project
    open: boolean
    onClose: () => void
}

export default function ProjectPaymentModal({ project, open, onClose }: ProjectPaymentModalProps) {

    const queryClient = useQueryClient();
    const projectService = useProjectService();

    const [action, setAction] = useState<null | 'confirm'>(null);

    const paymentMutation = useMutation({
        mutationFn: async () => projectService.addPayment(project!.id, 60),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["project", "payment", project?.id] });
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
                        You are about to collaborate with:
                    </Typography>
                    <Typography
                        variant="h5"
                        color="primary"
                        textAlign="center"
                        gutterBottom
                    >
                        {project.title}
                    </Typography>
                    <Stack direction="row" spacing={2} mt={3}>
                        <CatButton
                            variant="contained"
                            onClick={() => setAction('confirm')}
                        >
                            Pay
                        </CatButton>
                        <CatButton
                            variant="outlined"
                            onClick={handleClose}
                        >
                            Cancel
                        </CatButton>
                    </Stack>
                </>
            ) : (
                <>

                    <Typography variant="h6" textAlign="center" gutterBottom>
                        Are you sure you want to collaborate with: {project.currency} {10}
                    </Typography>
                    <Stack direction="row" spacing={2} mt={3}>
                        <CatButton
                            variant="contained"
                            onClick={handleConfirm}
                        >
                            Yes
                        </CatButton>
                        <CatButton
                            variant="outlined"
                            onClick={handleCancel}
                        >
                            No
                        </CatButton>
                    </Stack>
                </>
            )}
        </CatModal>
    );
}
