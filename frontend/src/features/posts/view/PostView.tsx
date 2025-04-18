import { Box } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import PostCard from 'src/features/posts/view/PostCard';
import PostModal from 'src/features/posts/view/PostModal';
import Post from 'src/models/Post';
import { usePostService } from 'src/services/usePostService';
import { useUserService } from 'src/services/useUserService';

interface PostViewProps {
    post: Post;
}

export default function PostView({ post }: PostViewProps) {

    const userService = useUserService();
    const postService = usePostService();

    const [open, setOpen] = useState(false);

    const handleOpenModal = () => setOpen(true);
    const handleCloseModal = () => setOpen(false);

    const { data: userData } = useQuery({
        queryFn: async () => {
            return await userService.getUserById(post.userId);
        },
        queryKey: ["user", post.userId],
        enabled: !!post.userId
    })

    const { data: imagesData } = useQuery({
        queryFn: async () => {
            return (await postService.getPostImages(post!.id)).content
        },
        queryKey: ["post", "images", post?.id],
        enabled: !!post
    })


    return (
        <>
            <Box onClick={handleOpenModal} sx={{ cursor: 'pointer' }}>
                <PostCard
                    post={post}
                    user={userData}
                    images={imagesData}
                />
            </Box>
            <PostModal
                post={post}
                user={userData}
                images={imagesData}
                open={open}
                onClose={handleCloseModal}
            />
        </>
    )
}
