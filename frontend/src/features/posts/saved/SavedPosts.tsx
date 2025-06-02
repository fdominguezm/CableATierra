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
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

export default function SavedPosts() {

    const postService = usePostService();
    const { t } = useTranslation();

    const [posts, setPosts] = useState<Post[]>([]);
    const [page, setPage] = useState(1);

    const [onTop, setOnTop] = useState(true);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const lastScrollTop = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            if (scrollContainerRef.current) {
                const currentScrollTop = scrollContainerRef.current.scrollTop;
                // Show image if back at top
                if (currentScrollTop === 0) {
                    setOnTop(true);
                }
                // Hide image when scrolling down from top
                else if (currentScrollTop > lastScrollTop.current + 5) {
                    setOnTop(false);
                }
                lastScrollTop.current = currentScrollTop;
            }
        };

        const container = scrollContainerRef.current
        if (container) {
            container.addEventListener("scroll", handleScroll);
        }

        return () => {
            if (container) {
                container.removeEventListener("scroll", handleScroll);
            }
        }
    }, [posts]);

    const handleScrollUpClick = () => {
        scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    };

    const { data, isLoading, isError } = useQuery({
        queryFn: async () => {
            const response = await postService.getSavedPosts(page);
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
        queryKey: ["posts", "saved", page]
    })

    return (
        <Box
            ref={scrollContainerRef}
            sx={{ overflowY: "auto", flexGrow: 1 }}
        >
            <Typography variant='h4' justifySelf='center' mb={2}>{t('post.saved.title')}</Typography>
            {posts.map((value) => (
                <Box key={value.id} sx={{ mb: 2 }}>
                    <PostView post={value} />
                </Box>
            ))}
            {!isLoading && !isError && posts.length == 0 &&
                <Typography justifySelf='center'>
                    {t('post.saved.empty')}
                </Typography>
            }
            {!isLoading && !isError && page < (data ?? 1) &&
                <CatButton
                    onClick={() => setPage(page + 1)}
                >
                    {t("project.view.load")}
                </CatButton>
            }
            {isLoading && <LoadingComponent message={t("loading")} />}
            {isError && <ErrorComponent />}

            <Collapse in={!onTop}>
                <Fab
                    onClick={handleScrollUpClick}
                    color="primary"
                    size="medium"
                    sx={{
                        position: "fixed",
                        left: "50%",
                        transform: "translateX(-50%)",
                        bottom: "16px",
                    }}
                >
                    <KeyboardArrowUpIcon />
                </Fab>
            </Collapse>
        </Box>
    )
}
