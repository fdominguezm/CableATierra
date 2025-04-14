import { Add, Close } from '@mui/icons-material';
import { Box, Button, CircularProgress, FormControl, FormHelperText, IconButton, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useFormik } from 'formik';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from 'src/contexts/AuthContext';
import { usePostSchema } from 'src/features/posts/create/usePostSchema';
import { usePostService } from 'src/services/usePostService'
import { useProjectService } from 'src/services/useProjectService';

export default function PostForm() {

    const postService = usePostService();
    const projectService = useProjectService();
    const { postSchema } = usePostSchema();
    const { user } = useAuth();
    const { t } = useTranslation();

    const [imagePreviews, setImagePreviews] = useState<string[]>([])

    const formik = useFormik({
        initialValues: {
            projectId: "",
            title: "",
            content: "",
            images: [] as File[],
        },
        validationSchema: postSchema,
        onSubmit: () => {
            uploadMutation.mutate()
        },
    })

    const uploadMutation = useMutation({
        mutationFn: async () => {
            const response = await postService.createPost(
                Number(formik.values.projectId),
                formik.values.title,
                formik.values.content)

            formik.values.images.forEach(async (value) => {
                await postService.uploadPostImages(response.id, value)
            })
        }
    })

    const { data: projectData } = useQuery({
        queryFn: async () => {
            const response = await projectService.getUserMemberProjects(user!.id)
            return response.content
        },
        queryKey: ["member", user?.id],
        enabled: !!user
    })

    // Handle image selection and preview
    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.currentTarget.files?.[0] || null

        if (file) {
            // Update formik
            const updatedImages = [...formik.values.images, file]
            formik.setFieldValue("images", updatedImages)

            // Create new preview
            const objectUrl = URL.createObjectURL(file)
            setImagePreviews([...imagePreviews, objectUrl])
        }
    }

    // Remove an image
    const removeImage = (index: number) => {
        // Remove from formik values
        const updatedImages = [...formik.values.images]
        updatedImages.splice(index, 1)
        formik.setFieldValue("images", updatedImages)

        // Remove preview and revoke URL
        URL.revokeObjectURL(imagePreviews[index])
        const updatedPreviews = [...imagePreviews]
        updatedPreviews.splice(index, 1)
        setImagePreviews(updatedPreviews)
    }

    return (
        <Paper
            elevation={1}
            sx={{
                mx: "auto",
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
            }}
        >
            <form onSubmit={formik.handleSubmit}>
                <Box sx={{ p: 2 }}>
                    <FormControl fullWidth sx={{ mb: 2 }}>
                        <InputLabel id="project-label">{t('post.create.project')}</InputLabel>
                        <Select
                            labelId="project-label"
                            id="projectId"
                            name="projectId"
                            value={formik.values.projectId}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.projectId && Boolean(formik.errors.projectId)}
                            label="Project"
                        >
                            {projectData?.map((project) => (
                                <MenuItem key={project.id} value={project.id}>
                                    {project.title}
                                </MenuItem>
                            ))}
                        </Select>
                        <FormHelperText error={formik.touched.projectId && Boolean(formik.errors.projectId)}>
                            {formik.touched.projectId && formik.errors.projectId}
                        </FormHelperText>
                    </FormControl>
                    <TextField
                        fullWidth
                        id='title'
                        name='title'
                        placeholder={t('post.create.title')}
                        variant='outlined'
                        value={formik.values.title}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.title && Boolean(formik.errors.title)}
                        helperText={formik.touched.title && formik.errors.title}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        id="content"
                        name="content"
                        placeholder={t('post.create.content')}
                        variant="outlined"
                        multiline
                        rows={2}
                        value={formik.values.content}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.content && Boolean(formik.errors.content)}
                        helperText={formik.touched.content && formik.errors.content}
                        sx={{ mb: 2 }}
                    />

                    {/* Images section */}
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 1 }}>
                        {t('post.create.images')}
                        </Typography>

                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                            {/* Display image previews */}
                            {imagePreviews.map((preview, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        position: "relative",
                                        width: 120,
                                        height: 120,
                                        borderRadius: 1,
                                        overflow: "hidden",
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={preview}
                                        alt={`Image ${index + 1}`}
                                        sx={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                        }}
                                    />
                                    <IconButton
                                        size="small"
                                        sx={{
                                            position: "absolute",
                                            top: 4,
                                            right: 4,
                                            bgcolor: "rgba(255, 255, 255, 0.8)",
                                            "&:hover": {
                                                bgcolor: "rgba(255, 255, 255, 0.9)",
                                            },
                                        }}
                                        onClick={() => removeImage(index)}
                                    >
                                        <Close fontSize="small" />
                                    </IconButton>
                                </Box>
                            ))}

                            {/* Add additional image button */}
                            {imagePreviews.length < 5 &&
                                <Box
                                    sx={{
                                        width: 120,
                                        height: 120,
                                        bgcolor: "#e0e0e0",
                                        borderRadius: 1,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                    }}
                                    onClick={() => document.getElementById("additional-image-upload")?.click()}
                                >
                                    <input
                                        accept="image/png, image/jpeg, image/jpg"
                                        id="additional-image-upload"
                                        type="file"
                                        onChange={handleImageChange}
                                        style={{ display: "none" }}
                                    />
                                    <Box
                                        sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: "50%",
                                            border: "2px solid #333",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <Add sx={{ fontSize: 24, color: "#333" }} />
                                    </Box>
                                </Box>
                            }
                        </Box>
                    </Box>

                    {/* Submit button */}
                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={!formik.isValid || uploadMutation.isPending}
                        sx={{
                            mt: 2,
                            borderRadius: 50,
                            py: 1.5,
                        }}
                    >
                        {uploadMutation.isPending ? <CircularProgress size={24} color="inherit" /> : <>{t('post.create.submit')}</>}
                    </Button>
                </Box>
            </form>
        </Paper>
    )
}
