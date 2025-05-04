import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import { IconButton } from "@mui/material"
import { useState } from "react";
import CatBoxOutlined from "src/components/design/CatBoxOutlined";
import ImageBox from "src/features/images/ImageBox";

interface ImageCarouselProps {
    images: (string | null)[]
}

export default function ImageCarousel({ images }: ImageCarouselProps) {

    const [selectedIndex, setSelectedIndex] = useState(0);

    const showPrev = () => {
        if (images)
            setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
    }

    const showNext = () => {
        if (images)
            setSelectedIndex((prev) => (prev + 1) % images.length);
    }
    return (
        <CatBoxOutlined
            sx={{
                width: '100%',
                height: '100%',
                flexDirection: 'row',
                display: 'flex'
            }}
        >
            <IconButton
                onClick={showPrev}
                sx={{
                    height: '100%',
                    zIndex: 2
                }}
            >
                <ArrowBackIos />
            </IconButton>

            {images &&
                <ImageBox
                    imagePreview={images[selectedIndex]}
                    imageIdx={selectedIndex}
                    sx={{
                        width: '100%',
                        borderRadius: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mt: 1,
                        mb: 1
                    }}
                />
            }

            <IconButton
                onClick={showNext}
                sx={{
                    height: '100%',
                    zIndex: 2,
                }}
            >
                <ArrowForwardIos />
            </IconButton>
        </CatBoxOutlined>
    )
}
