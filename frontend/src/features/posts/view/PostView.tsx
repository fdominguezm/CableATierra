import { Box } from '@mui/material';
import { useQueries, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import PostCard from 'src/features/posts/view/PostCard';
import PostModal from 'src/features/posts/view/PostModal';
import Post from 'src/models/Post';
import { useImageService } from 'src/services/useImageService';
import { usePostService } from 'src/services/usePostService';
import { useUserService } from 'src/services/useUserService';

interface PostViewProps {
    post: Post;
}

export default function PostView({ post }: PostViewProps) {

    const userService = useUserService();
    const postService = usePostService();
    const imageService = useImageService();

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
        queryFn: async () => (await postService.getPostImages(post!.id)).content,
        queryKey: ["post", "images", post?.id],
        enabled: !!post
    })

    const imageQueries = useQueries({
        queries: (imagesData ?? []).map((id) => ({
            queryKey: ["image", id],
            queryFn: async () => await imageService.getImage(id),
            enabled: !!id,
        })),
    });

    // Create previews once images are loaded
    const imagePreviews = imageQueries.map((query) => {
        if (query.data?.image) {
            const mimeType = "image/jpeg";
            return `data:${mimeType};base64,${query.data.image}`;
        }
        return null;
    });

    return (
        <>
            <Box onClick={handleOpenModal} sx={{ cursor: 'pointer' }}>
                <PostCard
                    post={post}
                    user={userData}
                    images={imagePreviews}
                />
            </Box>
            <PostModal
                post={post}
                user={userData}
                images={imagePreviews}
                open={open}
                onClose={handleCloseModal}
            />
        </>
    )
}
