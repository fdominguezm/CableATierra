import { Box, Collapse, Fab, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import CatButton from "src/components/design/CatButton";
import ErrorComponent from "src/components/ErrorComponent";
import LoadingComponent from "src/components/LoadingComponent";
import { SearchProps } from "src/features/search/SearchView";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { usePostService } from "src/services/usePostService";
import Post from "src/models/Post";
import PostView from "src/features/posts/view/PostView";

export default function PostSearchTab({ value }: SearchProps) {

    const postService = usePostService();
    const { t } = useTranslation();

    const [posts, setPosts] = useState<Post[]>([]);
    const [page, setPage] = useState(1);

    const { data, isLoading, isError } = useQuery({
        queryFn: async () => {
            const response = await postService.searchPosts(value, page);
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
        queryKey: ["search", "posts", value, page],
    })

    const [showUpIcon, setShowUpIcon] = useState(true);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const lastScrollTop = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            if (scrollContainerRef.current) {
                const currentScrollTop = scrollContainerRef.current.scrollTop;

                // Show image if back at top
                if (currentScrollTop === 0) {
                    setShowUpIcon(true);
                }
                // Hide image when scrolling down from top
                else if (currentScrollTop > lastScrollTop.current + 5) {
                    setShowUpIcon(false);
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
    }, [data]);

    const handleScrollUpClick = () => {
        scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <Box
            ref={scrollContainerRef}
            sx={{ overflowY: "auto", p: 2 }}
        >
            {posts.map((value) => (
                <Box key={value.id} sx={{ mb: 2 }}>
                    <PostView post={value} />
                </Box>
            ))}
            {!isLoading && !isError && posts.length == 0 &&
                <Typography>
                    {t('search.empty')}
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

            <Collapse in={!showUpIcon}>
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
