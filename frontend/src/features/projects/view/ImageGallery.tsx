import { Box, Modal, IconButton } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos, Close } from "@mui/icons-material";
import { useState } from "react";
import ImageBox from "./ImageBox"; // Your existing ImageBox component

interface Props {
    imagesData: number[];
}

export default function ImageGallery({ imagesData }: Props) {

    const [open, setOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const handleOpen = (index: number) => {
        setSelectedIndex(index);
        setOpen(true);
    };

    const handleClose = () => setOpen(false);

    const showPrev = () =>
        setSelectedIndex((prev) => (prev - 1 + imagesData.length) % imagesData.length);
    const showNext = () =>
        setSelectedIndex((prev) => (prev + 1) % imagesData.length);

    return (
        <>
            {/* Preview Gallery */}
            <Box display="flex">
                {imagesData?.map((value, index) => (
                    <ImageBox
                        key={value}
                        imageId={value}
                        onClick={() => handleOpen(index)}
                        sx={{
                            width: 120,
                            height: 120,
                            bgcolor: "#e0e0e0",
                            borderRadius: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            mr: 2,
                        }}
                    />
                ))}
            </Box>

            {/* Modal Carousel */}
            <Modal open={open} onClose={handleClose}>
                <Box
                    sx={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100vw",
                        height: "100vh",
                        backgroundColor: "rgba(0,0,0,0.9)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    {/* Close Button */}
                    <IconButton
                        onClick={handleClose}
                        sx={{
                            position: "absolute",
                            top: 16,
                            right: 16,
                            color: "white",
                            zIndex: 2,
                        }}
                    >
                        <Close />
                    </IconButton>

                    {/* Left Arrow */}
                    <IconButton
                        onClick={showPrev}
                        sx={{
                            position: "absolute",
                            left: 16,
                            color: "white",
                            zIndex: 2,
                        }}
                    >
                        <ArrowBackIos />
                    </IconButton>

                    {/* Current Image */}
                    <Box
                        sx={{
                            maxWidth: "90vw",
                            maxHeight: "90vh",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <ImageBox
                            imageId={imagesData[selectedIndex]}
                            sx={{
                                maxWidth: "100%",
                                maxHeight: "100%",
                                borderRadius: 2,
                            }}
                        />
                    </Box>

                    {/* Right Arrow */}
                    <IconButton
                        onClick={showNext}
                        sx={{
                            position: "absolute",
                            right: 16,
                            color: "white",
                            zIndex: 2,
                        }}
                    >
                        <ArrowForwardIos />
                    </IconButton>
                </Box>
            </Modal>
        </>
    );
}
