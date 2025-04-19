import { Box, Button, Card, Modal, Stack, Typography, useTheme } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Project from 'src/models/Project'
import { useProjectService } from 'src/services/useProjectService'

interface ProjectInvitationModalProps {
    project: Project
    open: boolean
    onClose: () => void
}

export default function ProjectInvitationModal({ project, open, onClose }: ProjectInvitationModalProps) {

    const theme = useTheme();
    const queryClient = useQueryClient();
    const projectService = useProjectService();
    const { t } = useTranslation();

    const [action, setAction] = useState<null | 'accept' | 'reject'>(null);

    const acceptMutation = useMutation({
        mutationFn: async () => projectService.acceptProjectMember(project!.id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["project", "pending", project?.id] });
        }
    })

    const rejectMutation = useMutation({
        mutationFn: async () => projectService.rejectProjectMember(project!.id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["project", "pending", project?.id] });
        }
    })

    const handleConfirm = () => {
        if (action === 'accept') {
            acceptMutation.mutate();
        } else if (action === 'reject') {
            rejectMutation.mutate();
        }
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
                                {t('project.invitation.title')}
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
                                    onClick={() => setAction('accept')}
                                >
                                    {t('project.invitation.accept')}
                                </Button>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    onClick={() => setAction('reject')}
                                >
                                    {t('project.invitation.reject')}
                                </Button>
                            </Stack>
                        </>
                    ) : (
                        <>
                            {action == 'accept' ?
                                <Typography variant="h6" textAlign="center" gutterBottom>
                                    {t('project.invitation.sure-yes')}
                                </Typography> :
                                <Typography variant="h6" textAlign="center" gutterBottom>
                                    {t('project.invitation.sure-no')}
                                </Typography>
                            }
                            <Stack direction="row" spacing={2} mt={3}>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={handleConfirm}
                                >
                                    {t('project.invitation.yes')}
                                </Button>
                                <Button variant="outlined" onClick={handleCancel}>
                                    {t('project.invitation.cancel')}
                                </Button>
                            </Stack>
                        </>
                    )}
                </Card>
            </Box>
        </Modal>
    );
}
