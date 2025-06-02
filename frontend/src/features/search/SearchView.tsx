import { Divider, Tab, Tabs, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import PostSearchTab from "src/features/search/tabs/PostSearchTab";
import ProjectSearchTab from "src/features/search/tabs/ProjectSearchTab";
import UserSearchTab from "src/features/search/tabs/UserSearchTab";
import { usePostService } from "src/services/usePostService";
import { useProjectService } from "src/services/useProjectService";
import { useUserService } from "src/services/useUserService";
import { useTranslation } from "react-i18next";

export interface SearchProps {
    value: string;
}

export default function SearchView({ value }: SearchProps) {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const userService = useUserService();
    const postService = usePostService();
    const projectService = useProjectService();
    const { t } = useTranslation();

    const tabMap = ['users', 'posts', 'projects'];
    const tabIndexMap: Record<string, number> = {
        users: 0,
        posts: 1,
        projects: 2,
    };

    const tabParam = searchParams.get('tab');
    const initialTabIndex = tabParam && tabIndexMap[tabParam] !== undefined ? tabIndexMap[tabParam] : 0;

    const [tabIndex, setTabIndex] = useState(initialTabIndex);

    // Sync tab index from URL when tab param changes
    useEffect(() => {
        if (tabParam && tabIndexMap[tabParam] !== undefined) {
            setTabIndex(tabIndexMap[tabParam]);
        }
    }, [tabParam]);

    const handleChange = (_: React.SyntheticEvent, newValue: number) => {
        setTabIndex(newValue);

        const newTab = tabMap[newValue];
        const params = new URLSearchParams(searchParams);
        params.set('tab', newTab);

        navigate(`?${params.toString()}`);
    };

    const { data: userCount } = useQuery({
        queryKey: ["search-count", "users", value],
        queryFn: async () => {
            const res = await userService.searchUser(value, 1);
            return res.totalCount;
        },
    });

    const { data: postCount } = useQuery({
        queryKey: ["search-count", "posts", value],
        queryFn: async () => {
            const res = await postService.searchPosts(value, 1);
            return res.totalCount;
        },
    });

    const { data: projectCount } = useQuery({
        queryKey: ["search-count", "projects", value],
        queryFn: async () => {
            const res = await projectService.searchProjects(value, 1);
            return res.totalCount;
        },
    });

    return (
        <>
            <Typography align="center">{value}</Typography>
            <Tabs value={tabIndex} onChange={handleChange} centered sx={{ mb: 2 }}>
                <Tab label={`${t('search.users')} (${userCount ?? 0})`} />
                <Tab label={`${t('search.posts')} (${postCount ?? 0})`} />
                <Tab label={`${t('search.projects')} (${projectCount ?? 0})`} />
            </Tabs>
            <Divider sx={{ mb: 2 }} />
            {tabIndex === 0 &&
                <UserSearchTab value={value} />
            }

            {tabIndex === 1 &&
                <PostSearchTab value={value} />
            }

            {tabIndex === 2 &&
                <ProjectSearchTab value={value} />
            }
        </>
    )
}
