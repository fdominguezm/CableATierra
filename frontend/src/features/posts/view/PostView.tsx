import { useQueries, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ErrorComponent from 'src/components/ErrorComponent';
import LoadingComponent from 'src/components/LoadingComponent';
import { useAuth } from 'src/contexts/AuthContext';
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

    const { user } = useAuth();
    const { t } = useTranslation();

    const [open, setOpen] = useState(false);

    const handleOpenModal = () => setOpen(true);
    const handleCloseModal = () => setOpen(false);

    const { data: userData, isLoading: userLoading, isError: userError } = useQuery({
        queryFn: async () => {
            return await userService.getUserById(post.userId);
        },
        queryKey: ["user", post.userId],
        enabled: !!post.userId
    })

    const { data: isFollowing, isLoading: followingLoading, isError: followingError } = useQuery({
        queryFn: async () => await userService.isFollowing(userData!.id),
        queryKey: ["following", userData?.id],
        enabled: !!userData && !!user && userData.id != user.id
    })

    const { data: isSaved, isLoading: savedLoading, isError: savedError } = useQuery({
        queryFn: async () => await postService.isSaved(post.id),
        queryKey: ["saved", post.id],
        enabled: !!post.id
    })

    const { data: isLiked, isLoading: likedLoading, isError: likedError } = useQuery({
        queryFn: async () => await postService.isLiked(post.id),
        queryKey: ["liked", post.id],
        enabled: !!post.id
    })

    const { data: imagesData, isLoading: imagesLoading, isError: imagesError } = useQuery({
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

    if (userLoading || followingLoading || savedLoading || likedLoading || imagesLoading) {
        return <LoadingComponent message={t("loading")} />;
    }

    if (userError || followingError || savedError || likedError || imagesError) {
        return <ErrorComponent message={t("error.message")} goBackTo={"/"} />;
    }

    return (
        <>
            {userData != undefined ?
                <>
                    <PostCard
                        post={post}
                        user={userData}
                        images={imagePreviews}
                        onClick={handleOpenModal}
                        isFollowing={isFollowing}
                        isSaved={isSaved}
                        isLiked={isLiked}
                    />
                    <PostModal
                        post={post}
                        user={userData}
                        images={imagePreviews}
                        open={open}
                        onClose={handleCloseModal}
                        isFollowing={isFollowing}
                        isSaved={isSaved}
                        isLiked={isLiked}
                    />
                </> :
                <ErrorComponent message={t("error.message")} goBackTo={"/"} />
            }
        </>
    )
}
