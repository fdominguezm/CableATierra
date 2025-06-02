import React, { ReactNode, useEffect, useState } from 'react'
import { Box } from "@mui/material";
import { useUserService } from 'src/services/useUserService';
import { useAuth } from 'src/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import LoadingComponent from 'src/components/LoadingComponent';
import ErrorComponent from 'src/components/ErrorComponent';
import { useTranslation } from 'react-i18next';
import UserTagSelector from '../tags/UserTagSelector';

type ThreeColumnLayoutProps = {
    leftContent: ReactNode;
    centerContent: ReactNode;
    rightContent: ReactNode;
};


const ThreeColumnLayout: React.FC<ThreeColumnLayoutProps> = ({
    leftContent,
    centerContent,
    rightContent,
}) => {
    const userService = useUserService();
    const { user } = useAuth();
    const { t } = useTranslation();
    const [isTagModalOpen, setIsTagModalOpen] = useState(false)



    const { data: userTagsData, isLoading: isTagsLoading, isError: isTagsError } = useQuery({
        queryFn: async () => {
            const response = await userService.getUserTags(user!.id)
            if (response?.length == 0) {
                setIsTagModalOpen(true);
            }
            return response;
        },
        queryKey: ["userTags", user!.id],
        enabled: !!user,
    });

    if (isTagsLoading) {
        return <LoadingComponent message={t("loading")} />;
    }

    if (isTagsError) {
        return <ErrorComponent message={t("error")} goBackTo={"/"} />;
    }


    return (
        <>
            <Box
                sx={{ display: "flex" }}
            >
                {/* Left Fixed Column */}
                <Box
                    sx={{ width: "25%", p: 2 }}
                >
                    {leftContent}
                </Box>

                {/* Scrollable Center Column */}
                <Box
                    sx={{ width: "50%", height: '90vh', display: 'flex', flexDirection: 'column', p: 2 }}
                >
                    {centerContent}
                </Box>

                {/* Right Fixed Column */}
                <Box
                    sx={{ width: "25%", p: 2 }}
                >
                    {rightContent}
                </Box>

            </Box>
            <UserTagSelector
                open={isTagModalOpen}
                id={user!.id}
                onClose={() => setIsTagModalOpen(false)}
                title={t('common.tags-title')}
                tagPostFunction={userService.saveUserTags}
                text="userTags"
            />
        </>
    )
}

export default ThreeColumnLayout;