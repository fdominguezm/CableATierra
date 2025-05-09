import { Box, Divider, IconButton, Typography, useTheme } from "@mui/material"
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Post from "src/models/Post"
import User from "src/models/User"
import ImageCarousel from "src/features/images/ImageCarousel";
import { useTranslation } from "react-i18next";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { usePostService } from "src/services/usePostService";
import PostUser from "src/features/posts/view/PostUser";
import CatModal from "src/components/design/CatModal";
import CatBoxOutlined from "src/components/design/CatBoxOutlined";
import PostChat from "src/features/posts/view/PostChat";


interface PostModalProps {
    post: Post
    user: User
    images: (string | null)[]
    open: boolean
    onClose: () => void
    isFollowing: boolean | undefined
    isSaved: boolean | undefined
    isLiked: boolean | undefined
}

export default function PostModal({ post, user, images, open, onClose, isFollowing, isSaved, isLiked, }: PostModalProps) {

    const theme = useTheme();
    const navigate = useNavigate();

    const { t } = useTranslation();

    const postService = usePostService();
    const queryClient = useQueryClient();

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

    const unsaveMutation = useMutation({
        mutationFn: async () => postService.unsavePost(post.id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["saved", post.id] });
        }
    })

    const unlikeMutation = useMutation({
        mutationFn: async () => postService.unlikePost(post.id),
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
        <CatModal
            open={open}
            onClose={onClose}
            sx={{
                width: '80%',
                height: '80%',
                display: "flex",
                flexDirection: 'row'
            }}
        >
            {images.length != 0 ?
                <>
                    <Box display="flex" flexDirection='column' justifyContent="space-between" alignItems="center" width='70%'>
                        <Box display="flex" width='100%'>
                            <PostUser user={user} isFollowing={isFollowing} formattedDate={formattedDate} />
                        </Box>
                        {/* Title */}
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            {post.title}
                        </Typography>
                        <Box sx={{ width: '100%', height: '80%', maxHeight: '80%' }} >
                            <ImageCarousel images={images} />
                        </Box>
                    </Box>
                    <Divider orientation="vertical" flexItem sx={{ mx: 2, borderColor: theme.palette.primary.main }} />
                    <Box display="flex" flexDirection='column' justifyContent="space-between" alignItems="center" width='25%' pl={4}>
                        <CatBoxOutlined
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            sx={{
                                cursor: 'pointer',
                                p: 1
                            }}
                            onClick={() => navigate(`/project/${post.projectId}`)}
                        >
                            <Typography fontWeight="bold">
                                {post.projectTitle}
                            </Typography>
                        </CatBoxOutlined>
                        <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            width="100%"
                            mt={2}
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
                                        onClick={() => unlikeMutation.mutate()}
                                        disabled={unlikeMutation.isPending}
                                    >
                                        <FavoriteIcon />
                                        {likes != undefined && <Typography>{likes} {likes === 1 ? t('post.view.like') : t('post.view.likes')}</Typography>}
                                    </IconButton> :
                                    <IconButton
                                        onClick={() => likeMutation.mutate()}
                                        disabled={likeMutation.isPending}
                                        color='primary'
                                    >
                                        <FavoriteBorderIcon />
                                        {likes != undefined && <Typography>{likes} {likes === 1 ? t('post.view.like') : t('post.view.likes')}</Typography>}
                                    </IconButton>
                                }
                                </>
                            }
                            {isSaved !== undefined &&
                                <> {isSaved ?
                                    <IconButton
                                        color='primary'
                                        onClick={() => unsaveMutation.mutate()}
                                        disabled={unsaveMutation.isPending}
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
                        <PostChat postId={post.id} />
                    </Box>
                </> :
                <>
                    <Box display="flex" flexDirection='column' justifyContent="space-between" alignItems="center" width='100%'>
                        <Box display="flex" width='100%'>
                            <Box display="flex" flexDirection='column' justifyContent="space-between" alignItems="center" width='70%'>
                                <Box display="flex" width='100%'>
                                    <PostUser user={user} isFollowing={isFollowing} formattedDate={formattedDate} />
                                </Box>
                            </Box>
                            <Box display="flex" flexDirection='column' justifyContent="space-between" alignItems="center" width='30%' pl={4}>
                                <CatBoxOutlined
                                    display="flex"
                                    justifyContent="center"
                                    alignItems="center"
                                    sx={{
                                        cursor: 'pointer',
                                        p: 1
                                    }}
                                    onClick={() => navigate(`/project/${post.projectId}`)}
                                >
                                    <Typography fontWeight="bold">
                                        {post.projectTitle}
                                    </Typography>
                                </CatBoxOutlined>
                            </Box>
                        </Box>
                        {/* Title */}
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            {post.title}
                        </Typography>
                        <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            width="100%"
                            mt={2}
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
                                        onClick={() => unlikeMutation.mutate()}
                                        disabled={unlikeMutation.isPending}
                                    >
                                        <FavoriteIcon />
                                        {likes != undefined && <Typography>{likes} {likes === 1 ? t('post.view.like') : t('post.view.likes')}</Typography>}
                                    </IconButton> :
                                    <IconButton
                                        onClick={() => likeMutation.mutate()}
                                        disabled={likeMutation.isPending}
                                        color='primary'
                                    >
                                        <FavoriteBorderIcon />
                                        {likes != undefined && <Typography>{likes} {likes === 1 ? t('post.view.like') : t('post.view.likes')}</Typography>}
                                    </IconButton>
                                }
                                </>
                            }
                            {isSaved !== undefined &&
                                <> {isSaved ?
                                    <IconButton
                                        color='primary'
                                        onClick={() => unsaveMutation.mutate()}
                                        disabled={unsaveMutation.isPending}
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
                        <PostChat postId={post.id} />
                    </Box>
                </>}
        </CatModal>

    )
}
