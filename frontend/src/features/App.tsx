import PostCard from 'src/features/posts/view/PostCard'
import Post from 'src/models/Post'
import PostForm from 'src/features/posts/create/PostForm'

const post: Post = {
  id: 1,
  projectId: 101,
  projectTitle: "AI Research Project",
  userId: 1,
  title: "First Post",
  content: "This is the first post about the AI research project.",
  timestamp: "2025-04-13T10:00:00Z"
}

export default function App() {
  return (
    <div>
      App
      <PostForm/>
      <PostCard post={post}/>
    </div>
  )
}
