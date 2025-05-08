import { Box, Typography } from '@mui/material'
import CatAvatar, { CatAvatarProps } from 'src/components/design/CatAvatar'

export interface CatUserProps extends CatAvatarProps {
    name: string
    size?: "small" | "medium" | "large";
}

export default function CatUser({ name, src, size = "medium", ...props }: CatUserProps) {
    const avatarSize = size === "small" ? 24 : size === "large" ? 48 : 32;
    const fontSize = size === "small" ? "caption" : size === "large" ? "h6" : "body1";
    
    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1
            }}
            {...props}
        >
            <CatAvatar src={src} sx={{ width: avatarSize, height: avatarSize }} />
            <Typography variant={fontSize}>{name}</Typography>
        </Box>
    )
}
