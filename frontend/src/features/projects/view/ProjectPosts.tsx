import { Box } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import CatButton from 'src/components/design/CatButton';
import ErrorComponent from 'src/components/ErrorComponent';
import LoadingComponent from 'src/components/LoadingComponent';
import PostView from 'src/features/posts/view/PostView';
import Post from 'src/models/Post';
import { usePostService } from 'src/services/usePostService';

interface ProjectProps {
    projectId: number;
}

export default function ProjectPosts({ projectId }: ProjectProps) {

    const postService = usePostService();
    const { t } = useTranslation();

    const [posts, setPosts] = useState<Post[]>([]);
    const [page, setPage] = useState(1);

    const { data, isLoading, isError } = useQuery({
        queryFn: async () => {
            const response = await postService.getProjectPosts(projectId, page);
            if (response.content.length != 0) {
                if (posts.length != 0 && posts[0].projectId != response.content[0].projectId) {
                    setPosts(response.content)
                } else {
                    const aux = response.content.filter(element => !posts.some((post) => element.id === post.id))
                    setPosts(posts.concat(aux));
                }
            } else {
                setPosts([])
            }
            return response.totalPages;
        },
        queryKey: ["posts", "project", projectId, page],
        enabled: !!projectId
    })

    return (
        <>
            {posts.map((value) => (
                <Box key={value.id} sx={{ mb: 2 }}>
                    <PostView post={value} />
                </Box>
            ))}
            {!isLoading && !isError && page < (data ?? 1) &&
                <CatButton
                    onClick={() => setPage(page + 1)}
                >
                    {t("project.view.load")}
                </CatButton>
            }
            {isLoading && <LoadingComponent message={t("loading")} />}
            {isError && <ErrorComponent />}
        </>
    )
}
