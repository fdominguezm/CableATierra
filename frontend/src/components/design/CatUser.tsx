import { Box, Typography } from '@mui/material'
import CatAvatar, { CatAvatarProps } from 'src/components/design/CatAvatar'

export interface CatUserProps extends CatAvatarProps {
    name: string
}

export default function CatUser({ name, src, ...props }: CatUserProps) {
    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1
            }}
            {...props}
        >
            <CatAvatar src={src} />
            <Typography variant="body1">{name}</Typography>
        </Box>
    )
}
