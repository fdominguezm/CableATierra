import { Card, Modal, useTheme } from '@mui/material'
import ImageCarousel from 'src/features/images/ImageCarousel';

interface ProjectModalProps {
    images: (string | null)[];
    open: boolean;
    onClose: () => void;
}

export default function ProjectModal({ images, open, onClose }: ProjectModalProps) {

    const theme = useTheme();

    return (
        <Modal
            open={open}
            onClose={onClose}
            slotProps={{
                backdrop: {
                    sx: {
                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    }
                }
            }}
        >
            <Card
                variant="outlined"
                sx={{
                    borderRadius: 3,
                    borderColor: theme.palette.primary.main,
                    boxShadow: theme.shadows[3],
                    width: '60%',
                    height: '80%',
                    display: "flex",
                    flexDirection: 'row',
                    mx: 'auto',
                    my: 4,
                    p: 2
                }}>
                <ImageCarousel images={images} />
            </Card>
        </Modal>
    )
}
