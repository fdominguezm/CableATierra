import { Typography, Box } from '@mui/material';
import User from 'src/models/User';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUserService } from 'src/services/useUserService';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import CatAvatar from 'src/components/design/CatAvatar';
import CatButton from 'src/components/design/CatButton';

interface PostUserProps {
    user: User
    isFollowing: boolean | undefined
    formattedDate: string
}

export default function PostUser({ user, isFollowing, formattedDate }: PostUserProps) {

    const userService = useUserService();
    const queryClient = useQueryClient();

    const { t } = useTranslation();

    const followMutation = useMutation({
        mutationFn: async () => userService.follow(user!.id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["following", user?.id] });
        }
    })

    const unfollowMutation = useMutation({
        mutationFn: async () => userService.unfollow(user!.id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["following", user?.id] });
        }
    })

    return (
        <>
            <Box component={Link} to={`/profile/${user.id}`}>
                <CatAvatar src={user.profilePicture} />
            </Box>
            <Box
                component={Link}
                to={`/profile/${user.id}`}
                sx={{
                    textDecoration: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                    ml: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    lineHeight: 1,
                }}
            >
                <Box sx={{ pt: 2 }}>
                    <Typography
                        variant="subtitle1"
                        fontWeight="bold"
                        sx={{ lineHeight: 1 }}
                    >
                        {user.name}
                    </Typography>

                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                            lineHeight: 1
                        }}
                    >
                        {formattedDate}
                    </Typography>
                </Box>
            </Box>
            {isFollowing !== undefined &&
                <>
                    {!isFollowing ?
                        <CatButton
                            size="small"
                            sx={{
                                ml: 1,
                            }}
                            variant="outlined"
                            onClick={() => followMutation.mutate()}
                            disabled={followMutation.isPending}
                        >
                            {t('post.view.follow')}
                        </CatButton>
                        :
                        <CatButton
                            size="small"
                            sx={{
                                ml: 1,
                            }}
                            onClick={() => unfollowMutation.mutate()}
                            disabled={unfollowMutation.isPending}
                        >
                            {t('post.view.following')}
                        </CatButton>
                    }
                </>
            }
        </>
    )
}
