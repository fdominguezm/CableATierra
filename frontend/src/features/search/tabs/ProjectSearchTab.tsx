import { Box, Card, CardContent, Collapse, Fab, Typography, useTheme } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import CatButton from "src/components/design/CatButton";
import ErrorComponent from "src/components/ErrorComponent";
import LoadingComponent from "src/components/LoadingComponent";
import { SearchProps } from "src/features/search/SearchView";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useProjectService } from "src/services/useProjectService";
import Project from "src/models/Project";
import { useNavigate } from "react-router-dom";

export default function ProjectSearchTab({ value }: SearchProps) {

    const projectService = useProjectService();
    const { t } = useTranslation();
    const navigate = useNavigate();
    const theme = useTheme();

    const [projects, setProjects] = useState<Project[]>([]);
    const [page, setPage] = useState(1);

    const { data, isLoading, isError } = useQuery({
        queryFn: async () => {
            const response = await projectService.searchProjects(value, page);
            if (response.content.length != 0) {
                if (page === 1) {
                    setProjects(response.content);
                } else {
                    const aux = response.content.filter(element => !projects.some((project) => element.id === project.id))
                    setProjects(projects.concat(aux));
                }
            } else {
                setProjects([])
            }
            return response.totalPages;
        },
        queryKey: ["search", "projects", value, page],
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
            {projects.map((value) => (
                <Box key={value.id} sx={{ mb: 2 }}>
                    <Card
                        key={value.id}
                        sx={{
                            mb: 2,
                            borderLeft: `4px solid ${theme.palette.primary.main}`,
                        }}
                        onClick={() => navigate(`/project/${value.id}`)}
                    >
                        <CardContent>
                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                <Box>
                                    <Typography fontWeight="bold">{value.title}</Typography>
                                    <Typography variant="caption" color="textSecondary">
                                        {value.currency} {value.minAmount} - {value.maxAmount}
                                    </Typography>
                                </Box>
                            </Box>
                            <Typography variant="body2" sx={{ mt: 0.5 }}>
                                {value.content}
                            </Typography>
                        </CardContent>
                    </Card>
                </Box>
            ))}
            {!isLoading && !isError && projects.length == 0 &&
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
