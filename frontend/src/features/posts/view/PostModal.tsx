import { Avatar, Box, Button, Card, Divider, IconButton, Modal, Typography, useTheme } from "@mui/material"
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import CommentIcon from '@mui/icons-material/Comment';
import FavoriteIcon from '@mui/icons-material/Favorite';
import Post from "src/models/Post"
import User from "src/models/User"
import { useState } from "react";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import ImageBox from "src/features/projects/view/ImageBox";


interface PostModalProps {
    post: Post
    user: User | undefined
    images: number[] | undefined
    open: boolean
    onClose: () => void
}

export default function PostModal({ post, user, images, open, onClose }: PostModalProps) {

    const theme = useTheme();

    const date = new Date(post.timestamp);
    const formattedDate = date.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit',
    });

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
                    width: '80%',
                    height: '80%',
                    display: "flex",
                    flexDirection: 'row',
                    mx: 'auto',
                    my: 4,
                    p: 2
                }}>
                <Box display="flex" flexDirection='column' justifyContent="space-between" alignItems="center" width='70%'>
                    <Box display="flex" gap={2} width='100%'>
                        {user ?
                            <>
                                {user.profilePicture ?
                                    <Avatar
                                        alt=""
                                        src=""
                                    /> :
                                    <Avatar src="/broken-image.jpg" />

                                }
                                <Box>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                        {user.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {formattedDate}
                                    </Typography>
                                </Box>
                                <Button
                                    size="small"
                                    sx={{ ml: 1 }}
                                    variant="outlined"
                                >
                                    + Seguir
                                </Button>
                            </> :
                            <>
                                <Avatar src="/broken-image.jpg" />
                                <Box>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                        Unknown
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {formattedDate}
                                    </Typography>
                                </Box>
                                <Button
                                    size="small"
                                    sx={{ ml: 1 }}
                                    variant="outlined"
                                >
                                    + Seguir
                                </Button>
                            </>
                        }
                    </Box>
                    {/* Title */}
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        {post.title}
                    </Typography>
                    <Box
                        sx={{
                            width: '100%',
                            height: '90%',
                            border: '2px solid',
                            borderColor: 'primary.main',
                            borderRadius: 2,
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
                        {images ?
                            <ImageBox
                                imageId={images[selectedIndex]}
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
                            :
                            <Box
                                sx={{
                                    width: '100%',
                                    bgcolor: "#e0e0e0",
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
                    </Box>
                </Box>
                <Divider orientation="vertical" flexItem sx={{ mx: 2, borderColor: theme.palette.primary.main }} />
                <Box display="flex" flexDirection='column' justifyContent="space-between" alignItems="center" width='25%' pl={4}>
                    <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        width="100%"
                        sx={{
                            border: '2px solid',
                            borderColor: 'primary.main',
                            borderRadius: '999px',
                        }}
                        mb={2}
                    >
                        <Typography fontWeight="bold">
                            {post.projectTitle}
                        </Typography>
                    </Box>
                    <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        width="100%"
                        mb={2}
                    >
                        <Typography variant="body1" color="text.primary">
                            {post.content}
                        </Typography>
                    </Box>
                    {/* Bookmark icon */}
                    < Box mb={2} display="flex" justifyContent="flex-end" >
                        <IconButton>
                            <FavoriteIcon />
                            Likes
                        </IconButton>
                        <IconButton>
                            <CommentIcon />
                            Comments
                        </IconButton>
                        <IconButton>
                            <BookmarkBorderIcon color="disabled" />
                            Save
                        </IconButton>
                    </Box>
                    <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        width="100%"
                        height='100%'
                        sx={{
                            border: '2px solid',
                            borderColor: 'primary.main',
                            borderRadius: 2,
                        }}
                    >
                        Aca Van Los Comentarios
                    </Box>
                </Box>
            </Card>
        </Modal>
    )
}
