import { Stack, Typography } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import CatButton from 'src/components/design/CatButton'
import CatModal from 'src/components/design/CatModal'
import Project from 'src/models/Project'
import { useProjectService } from 'src/services/useProjectService'

interface ProjectInvitationModalProps {
    project: Project
    open: boolean
    onClose: () => void
}

export default function ProjectInvitationModal({ project, open, onClose }: ProjectInvitationModalProps) {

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
                        <CatButton
                            variant="contained"
                            onClick={() => setAction('accept')}
                        >
                            {t('project.invitation.accept')}
                        </CatButton>
                        <CatButton
                            variant="outlined"
                            onClick={() => setAction('reject')}
                        >
                            {t('project.invitation.reject')}
                        </CatButton>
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
                        <CatButton
                            variant="contained"
                            onClick={handleConfirm}
                        >
                            {t('project.invitation.yes')}
                        </CatButton>
                        <CatButton
                            variant="outlined"
                            onClick={handleCancel}
                        >
                            {t('project.invitation.cancel')}
                        </CatButton>
                    </Stack>
                </>
            )}
        </CatModal>
    );
}
