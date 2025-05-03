import { Typography, Box, Button, useTheme } from '@mui/material';
import User from 'src/models/User';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUserService } from 'src/services/useUserService';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import CatAvatar from 'src/components/design/CatAvatar';

interface PostUserProps {
    user: User
    isFollowing: boolean | undefined
    formattedDate: string
}

export default function PostUser({ user, isFollowing, formattedDate }: PostUserProps) {

    const theme = useTheme();
    const userService = useUserService();
    const queryClient = useQueryClient();

    const { t } = useTranslation();

    const followMutation = useMutation({
        mutationFn: async () => userService.follow(user!.id),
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
                        <Button
                            size="small"
                            sx={{
                                ml: 1,
                                borderRadius: 2
                            }}
                            variant="outlined"
                            onClick={() => followMutation.mutate()}
                            disabled={followMutation.isPending}
                        >
                            {t('post.view.follow')}
                        </Button>
                        :
                        <Button
                            size="small"
                            sx={{
                                ml: 1,
                                backgroundColor: theme.palette.primary.main,
                                color: theme.palette.primary.contrastText,
                                borderRadius: 2
                            }}
                        >
                            {t('post.view.following')}
                        </Button>
                    }
                </>
            }
        </>
    )
}
