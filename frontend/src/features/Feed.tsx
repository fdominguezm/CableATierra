import { Box, Collapse, Fab, Typography } from '@mui/material'
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import CatButton from 'src/components/design/CatButton';
import ErrorComponent from 'src/components/ErrorComponent';
import LoadingComponent from 'src/components/LoadingComponent';
import PostView from 'src/features/posts/view/PostView'
import SearchView from 'src/features/search/SearchView';
import Post from 'src/models/Post'
import { useFeedService } from 'src/services/useFeedService';
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

export default function Feed() {

  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  const feedService = useFeedService();
  const { t } = useTranslation();

  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryFn: async () => {
      const response = await feedService.getFeed(page);
      if (response.length != 0) {
        if (page === 1) {
          setPosts(response);
        } else {
          const aux = response.filter(element => !posts.some((post) => element.id === post.id))
          setPosts(posts.concat(aux));
        }
      } else {
        if (page === 1) {
          setPosts([])
          setLastPage(false)
        } else {
          setLastPage(true)
        }
      }
      return response;
    },
    queryKey: ["feed", page],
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

  if (search)
    return <SearchView value={search} />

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
        <Typography justifySelf='center'>
          Welcome!
        </Typography>
      }
      {!isLoading && !isError && !lastPage && posts.length != 0 &&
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
