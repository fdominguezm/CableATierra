import { Theme } from '@emotion/react';
import { Avatar, SxProps } from '@mui/material'

export interface CatAvatarProps {
    src: string | null;
    sx?: SxProps<Theme>;
}

export default function CatAvatar({ src, sx }: CatAvatarProps) {
    return (
        <Avatar
            alt='avatar'
            src={src ? `data:image/jpeg;base64,${src}` : "/broken-image.jpg"}
            sx={sx}
        />

    )
}
