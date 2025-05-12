import { Box, Collapse, Fab, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CatButton from 'src/components/design/CatButton';
import ErrorComponent from 'src/components/ErrorComponent';
import LoadingComponent from 'src/components/LoadingComponent';
import PostView from 'src/features/posts/view/PostView';
import Post from 'src/models/Post';
import { usePostService } from 'src/services/usePostService';

interface UserPostsProps {
    userId: number;
}

export default function UserPosts({ userId }: UserPostsProps) {

    const postService = usePostService();
    const { t } = useTranslation();

    const [posts, setPosts] = useState<Post[]>([]);
    const [page, setPage] = useState(1);


    const { data, isLoading, isError } = useQuery({
        queryFn: async () => {
            const response = await postService.getPostsByUser(userId, page);
            if (response.content.length != 0) {
                if (page === 1) {
                    setPosts(response.content);
                } else {
                    const aux = response.content.filter(element => !posts.some((post) => element.id === post.id))
                    setPosts(posts.concat(aux));
                }
            } else {
                setPosts([])
            }
            return response.totalPages;
        },
        queryKey: ["userPosts", userId, page]
    })

    return (
        <Box
            sx={{ overflowY: "auto", flexGrow: 1, }}
        >
            {posts.map((value) => (
                <Box key={value.id} sx={{ mb: 2 }}>
                    <PostView post={value} />
                </Box>
            ))}
            {!isLoading && !isError && page < (data ?? 1) &&
                <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                    <CatButton
                        onClick={() => setPage(page + 1)}
                    >
                        {t("project.view.load")}
                    </CatButton>
                </Box>
            }
            {posts.length === 0 && !isLoading && !isError &&
                <Typography> {t("profile.posts.noPosts")}
                </Typography>}
            {isLoading && <LoadingComponent message={t("loading")} />}
            {isError && <ErrorComponent />}
        </Box>
    )
}
