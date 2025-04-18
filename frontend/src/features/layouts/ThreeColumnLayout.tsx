import React, { ReactNode } from 'react'
import { Box } from "@mui/material";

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
    return (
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
    )
}

export default ThreeColumnLayout;