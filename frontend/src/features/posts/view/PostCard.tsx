import { Card, CardContent, Typography, Avatar, Box, IconButton, Button, useTheme } from '@mui/material';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import Post from 'src/models/Post';
import User from 'src/models/User';
import ImagePreviews from 'src/features/images/ImagePreviews';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUserService } from 'src/services/useUserService';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { usePostService } from 'src/services/usePostService';

interface PostCardProps {
  post: Post;
  user: User | undefined
  images: (string | null)[]
  onClick: () => void
  isFollowing: boolean | undefined
  isSaved: boolean | undefined
  isLiked: boolean | undefined
}

export default function PostCard({ post, user, images, onClick, isFollowing, isSaved, isLiked }: PostCardProps) {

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

  const date = new Date(post.timestamp);
  const formattedDate = date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <Card variant="outlined" sx={{ borderRadius: 3, borderColor: 'primary.main', boxShadow: theme.shadows[3] }}>
      <CardContent>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Box display="flex" alignItems="center">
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
                        sx={{ ml: 1, 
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
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            sx={{
              border: '2px solid',
              borderColor: 'primary.main',
              borderRadius: '999px',
              textDecoration: 'none',
              color: 'inherit',
              cursor: 'pointer',
            }}
            p={1}
            component={Link}
            to={`/project/${post.projectId}`}
          >
            <Typography fontWeight="bold">
              {post.projectTitle}
            </Typography>
          </Box>
        </Box>

        <Box onClick={onClick} sx={{ cursor: 'pointer' }}>
          {/* Title */}
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            {post.title}
          </Typography>

          {/* Content */}
          <Typography variant="body1" color="text.primary" gutterBottom>
            {post.content}
          </Typography>

          {/* Images */}
          <Box display="flex">
            <ImagePreviews images={images} />
          </Box>
        </Box>
        {/* Bookmark icon */}
        < Box mt={2} display="flex" justifyContent="flex-end" >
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
      </CardContent>
    </Card >
  );
}
