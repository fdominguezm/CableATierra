import { Typography, Box, IconButton } from '@mui/material';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import Post from 'src/models/Post';
import User from 'src/models/User';
import ImagePreviews from 'src/features/images/ImagePreviews';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { usePostService } from 'src/services/usePostService';
import PostUser from 'src/features/posts/view/PostUser';
import CatCard from 'src/components/design/CatCard';
import CatBoxOutlined from 'src/components/design/CatBoxOutlined';

interface PostCardProps {
  post: Post;
  user: User
  images: (string | null)[]
  onClick: () => void
  isFollowing: boolean | undefined
  isSaved: boolean | undefined
  isLiked: boolean | undefined
}

export default function PostCard({ post, user, images, onClick, isFollowing, isSaved, isLiked }: PostCardProps) {

  const navigate = useNavigate();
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

  const date = new Date(post.timestamp);
  const formattedDate = date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <CatCard>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Box display="flex" alignItems="center">
          <PostUser user={user} isFollowing={isFollowing} formattedDate={formattedDate} />
        </Box>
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
              onClick={() => unlikeMutation.mutate()}
              disabled={unlikeMutation.isPending}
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
    </CatCard >
  );
}
