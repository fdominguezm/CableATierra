import { Box, Button, Card, Modal, Stack, Typography, useTheme } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Project from 'src/models/Project'
import { useProjectService } from 'src/services/useProjectService'

interface ProjectPaymentModalProps {
    project: Project
    open: boolean
    onClose: () => void
}

export default function ProjectPaymentModal({ project, open, onClose }: ProjectPaymentModalProps) {

    const theme = useTheme();
    const queryClient = useQueryClient();
    const projectService = useProjectService();
    const { t } = useTranslation();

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
        <Modal
            open={open}
            onClose={handleClose}
            slotProps={{
                backdrop: {
                    sx: {
                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    },
                },
            }}
        >
            <Box
                sx={{
                    position: 'absolute' as const,
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    outline: 'none',
                }}
            >
                <Card
                    variant="outlined"
                    sx={{
                        borderRadius: 3,
                        borderColor: theme.palette.primary.main,
                        boxShadow: theme.shadows[3],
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
                                <Button
                                    variant="contained"
                                    color="success"
                                    onClick={() => setAction('confirm')}
                                >
                                    Pay
                                </Button>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    onClick={handleClose}
                                >
                                    Cancel
                                </Button>
                            </Stack>
                        </>
                    ) : (
                        <>
                            
                            <Typography variant="h6" textAlign="center" gutterBottom>
                                Are you sure you want to collaborate with: {project.currency} {10}
                            </Typography>
                            <Stack direction="row" spacing={2} mt={3}>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={handleConfirm}
                                >
                                    Yes
                                </Button>
                                <Button variant="outlined" onClick={handleCancel}>
                                    No
                                </Button>
                            </Stack>
                        </>
                    )}
                </Card>
            </Box>
        </Modal>
    );
}
