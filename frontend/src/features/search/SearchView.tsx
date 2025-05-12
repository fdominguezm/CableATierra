import { Divider, Tab, Tabs, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import PostSearchTab from "src/features/search/tabs/PostSearchTab";
import ProjectSearchTab from "src/features/search/tabs/ProjectSearchTab";
import UserSearchTab from "src/features/search/tabs/UserSearchTab";
// import { useTranslation } from "react-i18next";

export interface SearchProps {
    value: string;
}

export default function SearchView({ value }: SearchProps) {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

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

    return (
        <>
            <Typography align="center">{value}</Typography>
            <Tabs value={tabIndex} onChange={handleChange} centered sx={{ mb: 2 }}>
                <Tab label="Users" />
                <Tab label="Posts" />
                <Tab label="Projects" />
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
