import { Close } from '@mui/icons-material';
import { Box, Divider, IconButton, List, ListItem, ListItemButton, Pagination, Typography } from '@mui/material'
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CatModal, { CatModalProps } from 'src/components/design/CatModal'
import CatUser from 'src/components/design/CatUser';
import { useAuth } from 'src/contexts/AuthContext';
import User from 'src/models/User';
import { useUserService } from 'src/services/useUserService';

interface MemberModalProps extends CatModalProps {
    members: User[]
    addMember: (user: User) => void
    removeMember: (userId: number) => void
}

export default function MemberModal({ members, addMember, removeMember, open, onClose, sx, ...props }: MemberModalProps) {

    const { t } = useTranslation();
    const userService = useUserService();
    const { user } = useAuth();

    const queryClient = useQueryClient();
    const [currentPage, setCurrentPage] = useState(1);

    const { data: dataMembers } = useQuery({
        queryFn: async () => {
            return await userService.getFriends(user!.id, currentPage)
        },
        queryKey: ["friends", user?.id, currentPage],
        enabled: !!user,
    })

    useEffect(() => {
        if (!!user && dataMembers?.totalPages && currentPage < dataMembers?.totalPages) {
            const nextPage = currentPage + 1;
            queryClient.prefetchQuery({
                queryFn: async () => {
                    return await userService.getFriends(user!.id, nextPage)
                },
                queryKey: ["friends", user?.id, nextPage],
            });
        }
    }, [currentPage, dataMembers]);


    return (
        <CatModal
            open={open}
            onClose={onClose}
            sx={sx}
            {...props}
        >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography id="member-modal-title" variant="h6" component="h2">
                    {t('project.create.selectMembers')}
                </Typography>
                <IconButton onClick={onClose}>
                    <Close />
                </IconButton>
            </Box>

            <Divider sx={{ mb: 2 }} />



            {!!dataMembers?.content && dataMembers.content.length != 0 ? <>
                <Typography>
                    {t('project.create.selectedMembers')}
                </Typography>

                <List sx={{ overflow: "auto" }}>
                    {members.map((user) => (
                        <ListItem key={user.id} disablePadding sx={{ mb: 0.5 }}>
                            <ListItemButton
                                onClick={() => removeMember(user.id)}
                            >
                                <CatUser name={user.name} src={user.profilePicture} />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>

                <Divider sx={{ mb: 2 }} />
                <List sx={{ overflow: "auto" }}>
                    {dataMembers.content
                        .filter((user) => !members.some((member) => member.id === user.id))
                        .map((user) => (
                            <ListItem key={user.id} disablePadding sx={{ mb: 0.5 }}>
                                <ListItemButton
                                    onClick={() => addMember(user)}
                                >
                                    <CatUser name={user.name} src={user.profilePicture} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                </List>
            </> :
                <Typography>
                    {t('project.create.emptyMembers')}
                </Typography>
            }

            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Pagination
                    count={dataMembers?.totalPages ?? 1}
                    page={currentPage}
                    onChange={(_, value) => setCurrentPage(value)}
                    size="small"
                    color="primary"
                />
            </Box>
        </CatModal>
    )
}
