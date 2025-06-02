import { Box, Collapse, Fab, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import CatButton from "src/components/design/CatButton";
import CatUser from "src/components/design/CatUser";
import ErrorComponent from "src/components/ErrorComponent";
import LoadingComponent from "src/components/LoadingComponent";
import { SearchProps } from "src/features/search/SearchView";
import User from "src/models/User";
import { useUserService } from "src/services/useUserService";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useNavigate } from "react-router-dom";

export default function UserSearchTab({ value }: SearchProps) {

    const userService = useUserService();
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [users, setUsers] = useState<User[]>([]);
    const [page, setPage] = useState(1);

    const { data, isLoading, isError } = useQuery({
        queryFn: async () => {
            const response = await userService.searchUser(value, page);
            if (response.content.length != 0) {
                if (page === 1) {
                    setUsers(response.content);
                } else {
                    const aux = response.content.filter(element => !users.some((user) => element.id === user.id))
                    setUsers(users.concat(aux));
                }
            } else {
                setUsers([])
            }
            return response.totalPages;
        },
        queryKey: ["search", "users", value, page],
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
            {users.map((value) => (
                <Box key={value.id} sx={{ mb: 2 }}>
                    <Box
                        sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
                        onClick={() => navigate("/profile/" + value.id)}
                    >
                        <CatUser src={value.profilePicture} name={value.name} />
                    </Box>
                </Box>
            ))
            }
            {
                !isLoading && !isError && users.length == 0 &&
                <Typography>
                    {t('search.empty')}
                </Typography>
            }
            {
                !isLoading && !isError && page < (data ?? 1) &&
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
        </Box >
    )
}
