import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import {
    Box,
    Dialog,
    DialogTitle,
    DialogActions,
    DialogContent,
    Button,
    IconButton,
    Slider,
    Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import getCroppedImg from "./cropUtils";
import { useTranslation } from "react-i18next";

interface ImageUploadModalProps {
    open: boolean;
    onClose: () => void;
    onImageCropped: (file: File, previewUrl: string) => void;
}

export default function ImageUploadModal({
    open,
    onClose,
    onImageCropped,
}: ImageUploadModalProps) {

    const { t } = useTranslation();

    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setImageSrc(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const onCropComplete = useCallback((_croppedArea: any, croppedPixels: any) => {
        setCroppedAreaPixels(croppedPixels);
    }, []);

    const handleCropImage = async () => {
        if (!imageSrc || !croppedAreaPixels) return;

        const { file, previewUrl } = await getCroppedImg(imageSrc, croppedAreaPixels, "profile.jpeg");
        onImageCropped(file, previewUrl);
        onClose();
        setImageSrc(null);
        setZoom(1);
        setCrop({ x: 0, y: 0 });
    };

    const handleClose = () => {
        setImageSrc(null);
        setCrop({ x: 0, y: 0 });
        setZoom(1);
        setCroppedAreaPixels(null);
        onClose();
    };


    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
            <DialogTitle>
                {t('register.profilePicture.title')}
                <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={{ position: "absolute", right: 8, top: 8 }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                {!imageSrc ? (
                    <Button variant="contained" component="label" fullWidth>
                        {t('register.profilePicture.select')}
                        <input type="file" accept="image/*" hidden onChange={handleFileChange} />
                    </Button>
                ) : (
                    <>
                        <Box position="relative" width="100%" height={300} bgcolor="#333">
                            <Cropper
                                image={imageSrc}
                                crop={crop}
                                zoom={zoom}
                                aspect={1}
                                cropShape="round"
                                showGrid={false}
                                onCropChange={setCrop}
                                onZoomChange={setZoom}
                                onCropComplete={onCropComplete}
                            />
                        </Box>

                        <Box mt={2}>
                            <Typography gutterBottom>{t('register.profilePicture.zoom')}</Typography>
                            <Slider
                                value={zoom}
                                min={1}
                                max={3}
                                step={0.1}
                                onChange={(_, value) => setZoom(value as number)}
                            />
                        </Box>
                    </>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>{t('register.profilePicture.cancel')}</Button>
                {imageSrc && <Button variant="contained" onClick={handleCropImage}>{t('register.profilePicture.crop')}</Button>}
            </DialogActions>
        </Dialog>
    );
};
