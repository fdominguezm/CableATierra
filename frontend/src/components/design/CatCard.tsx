import { Theme } from '@emotion/react';
import { Card, SxProps, useTheme } from '@mui/material'
import { PropsWithChildren } from 'react'

export interface CatCardProps extends PropsWithChildren {
    sx?: SxProps<Theme>;
}

export default function CatCard({ children, sx, ...props }: CatCardProps) {
    const theme = useTheme();
    return (
        <Card
            variant="outlined"
            sx={{
                borderRadius: 3,
                borderColor: theme.palette.primary.main,
                boxShadow: theme.shadows[3],
                p: 2,
                ...sx
            }}
            {...props}
            >
            {children}
        </Card>
    )
}
