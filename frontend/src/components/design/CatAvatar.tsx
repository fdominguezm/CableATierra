import { Avatar } from '@mui/material'

export interface CatAvatarProps {
    src: string | null
}

export default function CatAvatar({ src }: CatAvatarProps) {
    return (
        <Avatar
            alt='avatar'
            src={src ? `data:image/jpeg;base64,${src}` : "/broken-image.jpg"}
        />

    )
}
