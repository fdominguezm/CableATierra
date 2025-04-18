import { Box } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import ErrorComponent from 'src/components/ErrorComponent';
import LoadingComponent from 'src/components/LoadingComponent';
import PostView from 'src/features/posts/view/PostView';
import { usePostService } from 'src/services/usePostService';

interface ProjectProps {
    projectId: number;
}

export default function ProjectPosts({ projectId }: ProjectProps) {

    const postService = usePostService();
    const { t } = useTranslation();

    const { data: postData, isLoading, isError } = useQuery({
        queryFn: async () => {
            return (await postService.getProjectPosts(projectId)).content;
        },
        queryKey: ["posts", "project", projectId],
        enabled: !!projectId
    })

    if (isLoading) {
        return <LoadingComponent message={t("loading")} />;
    }

    if (isError) {
        return <ErrorComponent />;
    }

    return (
        <>
            {postData?.map((value) => (
                <Box key={value.id} sx={{mb:2}}>
                    <PostView  post={value} />
                </Box>
            ))}
        </>
    )
}
