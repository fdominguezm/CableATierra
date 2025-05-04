import { Box } from '@mui/material'
import PostView from 'src/features/posts/view/PostView'
import Post from 'src/models/Post'

const post: Post = {
  id: 1,
  projectId: 1,
  projectTitle: "AI Research Project",
  userId: 1,
  title: "First Post",
  content: "This is the first post about the AI research project.",
  timestamp: "2025-04-13T10:00:00Z"
}

export default function App() {
  return (
    <Box sx={{ overflowY: "auto", p: 2 }}>
      <Box p={2}>
        <PostView post={post} />
      </Box>
      <Box p={2}>
        <PostView post={post} />
      </Box>
      <Box p={2}>
        <PostView post={post} />
      </Box>
      <Box p={2}>
        <PostView post={post} />
      </Box>
      <Box p={2}>
        <PostView post={post} />
      </Box>
    </Box>
  )
}
