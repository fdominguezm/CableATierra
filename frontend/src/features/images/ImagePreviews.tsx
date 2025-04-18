import ImageBox from "src/features/images/ImageBox"

interface ImagePreviewsProps {
    images: (string | null)[]
}

export default function ImagePreviews({ images }: ImagePreviewsProps) {

    return (
        <>
            {images?.map((value, index) => (
                <ImageBox
                    key={index}
                    imagePreview={value}
                    imageIdx={index}
                    sx={{
                        width: 120,
                        height: 120,
                        borderRadius: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        mr: 2
                    }}
                />
            ))
            }
        </>
    )
}
