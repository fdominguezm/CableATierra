import { Card, CardContent, Typography, Avatar, Box, IconButton, Button, useTheme } from '@mui/material';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import Post from 'src/models/Post';
import ImageBox from 'src/features/projects/view/ImageBox';
import User from 'src/models/User';

interface PostCardProps {
  post: Post;
  user: User | undefined
  images: number[] | undefined
}

export default function PostCard({ post, user, images }: PostCardProps) {

  const theme = useTheme();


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
          <Box display="flex" alignItems="center" gap={2}>
            {user ?
              <>
                {user.profilePicture ?
                  <Avatar
                    alt=""
                    src=""
                  /> :
                  <Avatar src="/broken-image.jpg" />

                }
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {user.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formattedDate}
                  </Typography>
                </Box>
                <Button
                  size="small"
                  sx={{ ml: 1, color: 'orange.600', borderColor: 'orange.300' }}
                  variant="outlined"
                >
                  + Seguir
                </Button>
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
                <Button
                  size="small"
                  sx={{ ml: 1, color: 'orange.600', borderColor: 'orange.300' }}
                  variant="outlined"
                >
                  + Seguir
                </Button>
              </>
            }

          </Box>
          <Typography color="orange.600" fontWeight="bold">
            {post.projectTitle}
          </Typography>
        </Box>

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
          {images?.map((value) => (
            <ImageBox
              key={value}
              imageId={value}
              sx={{
                width: 120,
                height: 120,
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                mr: 2
              }}
            />
          ))
          }
        </Box>

        {/* Bookmark icon */}
        < Box mt={2} display="flex" justifyContent="flex-end" >
          <IconButton>
            <BookmarkBorderIcon color="disabled" />
          </IconButton>
        </Box>
      </CardContent>
    </Card >
  );
}
