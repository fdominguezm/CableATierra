import CatModal from 'src/components/design/CatModal';
import ImageCarousel from 'src/features/images/ImageCarousel';

interface ProjectModalProps {
    images: (string | null)[];
    open: boolean;
    onClose: () => void;
}

export default function ProjectModal({ images, open, onClose }: ProjectModalProps) {

    return (
        <CatModal
            open={open}
            onClose={onClose}
            sx={{
                width: '60%',
                height: '80%',
                display: "flex",
                flexDirection: 'row',
            }}
        >
            <ImageCarousel images={images} />
        </CatModal>
    )
}
