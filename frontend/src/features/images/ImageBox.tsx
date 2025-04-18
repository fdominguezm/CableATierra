import { Box, BoxProps } from '@mui/material';

interface ImageBoxProps extends BoxProps {
    imagePreview: string | null,
    imageIdx: number
}

export default function ImageBox({ imagePreview, imageIdx, sx, ...props }: ImageBoxProps) {

    return (
        <Box
            sx={{
                ...sx,
            }}
            {...props}
        >
            {imagePreview ?
                <Box
                    component="img"
                    src={imagePreview}
                    alt={`Image ${imageIdx}`}
                    sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: 'contain'
                    }}
                />
                :
                <Box
                    sx={{
                        width: "100%",
                        height: "100%",
                        bgcolor: "#e0e0e0"
                    }}
                />
            }
        </Box>
    )
}
