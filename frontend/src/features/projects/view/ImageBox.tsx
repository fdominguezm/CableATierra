import { useQuery } from '@tanstack/react-query';
import { useImageService } from 'src/services/useImageService'
import { Box, BoxProps, CircularProgress, Typography } from '@mui/material';
import { useEffect, useState } from 'react';

interface ImageBoxProps extends BoxProps {
    imageId: number,
}

export default function ImageBox({ imageId, sx, ...props }: ImageBoxProps) {

    const imageService = useImageService();

    const [imagePreview, setImagePreview] = useState<string | null>(null)

    const { data: imageData, isLoading, isError } = useQuery({
        queryFn: async () => {
                return await imageService.getImage(imageId)
     
        },
        queryKey: ["image", imageId],
        enabled: !!imageId
    })


    useEffect(() => {
        if (!imageData?.image) {
            setImagePreview(null);
            return;
        }
    
        const base64 = imageData.image;
        const mimeType = "image/jpeg";
        const dataUrl = `data:${mimeType};base64,${base64}`;
        setImagePreview(dataUrl);
    }, [imageData?.image]);
    


    return (
        <Box
            sx={{
                ...sx,
            }}
            {...props}
        >
            {isError ? (
                <Typography color="error">❌</Typography>
            ) : isLoading ? (
                <CircularProgress />
            ) : imagePreview ? (
                <Box
                    component="img"
                    src={imagePreview}
                    alt={`Image ${imageId}`}
                    sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: 'contain'
                    }}
                />
            ) : null}
        </Box>
    )
}
