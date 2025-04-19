import { Avatar, Box, Button, Card, Divider, IconButton, Modal, Typography, useTheme } from "@mui/material"
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Post from "src/models/Post"
import User from "src/models/User"
import ImageCarousel from "src/features/images/ImageCarousel";
import { useTranslation } from "react-i18next";
import { useUserService } from "src/services/useUserService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { usePostService } from "src/services/usePostService";


interface PostModalProps {
    post: Post
    user: User | undefined
    images: (string | null)[]
    open: boolean
    onClose: () => void
    isFollowing: boolean | undefined
    isSaved: boolean | undefined
    isLiked: boolean | undefined
}

export default function PostModal({ post, user, images, open, onClose, isFollowing, isSaved, isLiked, }: PostModalProps) {

    const theme = useTheme();

    const { t } = useTranslation();

    const userService = useUserService();
    const postService = usePostService();
    const queryClient = useQueryClient();

    const followMutation = useMutation({
        mutationFn: async () => userService.follow(user!.id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["following", user?.id] });
        }
    })

    const saveMutation = useMutation({
        mutationFn: async () => postService.savePost(post.id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["saved", post.id] });
        }
    })

    const likeMutation = useMutation({
        mutationFn: async () => postService.likePost(post.id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["liked", post.id] });
            queryClient.invalidateQueries({ queryKey: ["likes", post.id] });
        }
    })

    const { data: likes } = useQuery({
        queryFn: async () => postService.getPostLikes(post.id),
        queryKey: ["likes", post.id],
        enabled: !!post.id
    })

    const date = new Date(post.timestamp);
    const formattedDate = date.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit',
    });



    return (
        <Modal
            open={open}
            onClose={onClose}
            slotProps={{
                backdrop: {
                    sx: {
                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    }
                }
            }}
        >
            <Card
                variant="outlined"
                sx={{
                    borderRadius: 3,
                    borderColor: theme.palette.primary.main,
                    boxShadow: theme.shadows[3],
                    width: '80%',
                    height: '80%',
                    display: "flex",
                    flexDirection: 'row',
                    mx: 'auto',
                    my: 4,
                    p: 2
                }}>
                <Box display="flex" flexDirection='column' justifyContent="space-between" alignItems="center" width='70%'>
                    <Box display="flex" width='100%'>
                        {user ?
                            <>
                                <Box component={Link} to={`/profile/${user.id}`}>
                                    {user.profilePicture ?
                                        <Avatar
                                            alt={`profile ${user.email}`}
                                            src={`data:image/jpeg;base64,${user.profilePicture}`}
                                        /> :
                                        <Avatar src="/broken-image.jpg" />

                                    }
                                </Box>
                                <Box
                                    component={Link}
                                    to={`/profile/${user.id}`}
                                    sx={{
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        cursor: 'pointer',
                                    }}
                                >
                                    <Typography variant="subtitle1" fontWeight="bold">
                                        {user.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {formattedDate}
                                    </Typography>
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
                            </> :
                            <>
                                <Avatar src="/broken-image.jpg" />
                                <Box>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                        Unknown
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {formattedDate}
                                    </Typography>
                                </Box>
                            </>
                        }
                    </Box>
                    {/* Title */}
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        {post.title}
                    </Typography>
                    <Box sx={{ width: '100%', height:'80%', maxHeight:'80%'}} >
                        <ImageCarousel images={images} />
                    </Box>
                </Box>
                <Divider orientation="vertical" flexItem sx={{ mx: 2, borderColor: theme.palette.primary.main }} />
                <Box display="flex" flexDirection='column' justifyContent="space-between" alignItems="center" width='25%' pl={4}>
                    <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        width="100%"
                        sx={{
                            border: '2px solid',
                            borderColor: 'primary.main',
                            borderRadius: '999px',
                            textDecoration: 'none',
                            color: 'inherit',
                            cursor: 'pointer',
                        }}
                        component={Link}
                        to={`/project/${post.projectId}`}
                        mb={2}
                    >
                        <Typography fontWeight="bold">
                            {post.projectTitle}
                        </Typography>
                    </Box>
                    <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        width="100%"
                        mb={2}
                    >
                        <Typography variant="body1" color="text.primary">
                            {post.content}
                        </Typography>
                    </Box>
                    {/* Bookmark icon */}
                    < Box mb={2} display="flex" justifyContent="flex-end" >
                        {isLiked !== undefined &&
                            <> {isLiked ?
                                <IconButton
                                    color='primary'
                                >
                                    <FavoriteIcon />
                                </IconButton> :
                                <IconButton
                                    onClick={() => likeMutation.mutate()}
                                    disabled={likeMutation.isPending}
                                    color='primary'
                                >
                                    <FavoriteBorderIcon />
                                </IconButton>
                            }
                            </>
                        }
                        {likes && <IconButton>{likes} {likes === 1 ? t('post.view.like') : t('post.view.likes')}</IconButton>}
                        {isSaved !== undefined &&
                            <> {isSaved ?
                                <IconButton
                                    color='primary'
                                >
                                    <BookmarkIcon />
                                </IconButton> :
                                <IconButton
                                    onClick={() => saveMutation.mutate()}
                                    disabled={saveMutation.isPending}
                                    color='primary'
                                >
                                    <BookmarkBorderIcon />
                                </IconButton>
                            }
                            </>
                        }
                    </Box>
                    <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        width="100%"
                        height='100%'
                        sx={{
                            border: '2px solid',
                            borderColor: 'primary.main',
                            borderRadius: 2,
                        }}
                    >
                        Aca Van Los Comentarios
                    </Box>
                </Box>
            </Card>
        </Modal>
    )
}
