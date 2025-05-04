import { Box, BoxProps } from '@mui/material'


export default function CatBoxOutlined({ sx, children, ...props }: BoxProps) {
    return (
        <Box
            sx={{
                border: '2px solid',
                borderColor: 'primary.main',
                borderRadius: 2,
                ...sx
            }}
            {...props}
        >
            {children}
        </Box>
    )
}
