import { Box, Button, CircularProgress, IconButton, TextField, Typography } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { useFormik } from 'formik';
import { useState } from 'react'
import { useTranslation } from 'react-i18next';
import CatAvatar from 'src/components/design/CatAvatar';
import CatModal, { CatModalProps } from 'src/components/design/CatModal'
import { useAuth } from 'src/contexts/AuthContext';
import { useEditUserSchema } from 'src/features/profile/EditUserSchema';
import CloseIcon from '@mui/icons-material/Close';
import ImageUploadModal from 'src/features/register/ImageUploadModal';

export default function EditUserModal({ open, onClose, sx }: CatModalProps) {

    const { user, handleEditProfile, uploadProfilePicture } = useAuth();
    const { t } = useTranslation();
    const [profilePicture, setProfilePicture] = useState<string | null>(null);
    const { editUserSchema } = useEditUserSchema();
    const [modalOpen, setModalOpen] = useState(false);


    const uploadMutation = useMutation({
        mutationFn: async () => {
            if (formik.values.profilePicture) {
                await uploadProfilePicture(formik.values.profilePicture);
            }

            if (formik.values.username) {
                if (user?.provider === "local" && formik.values.password) {
                    await handleEditProfile(
                        formik.values.username,
                        formik.values.password,
                        formik.values.newPassword,
                        formik.values.repeatPassword
                    );
                } else {
                    await handleEditProfile(formik.values.username);
                }
            }
        },
        onSuccess: () => onClose()
    })

    const formik = useFormik({
        initialValues: {
            username: user?.name,
            email: user?.email,
            password: "",
            newPassword: "",
            repeatPassword: "",
            profilePicture: null as File | null,
        },
        validationSchema: editUserSchema,
        onSubmit: () => {
            uploadMutation.mutate()
        }
    })


    return (
        <>
            {modalOpen ? (
                <ImageUploadModal
                    open={modalOpen}
                    onClose={() => setModalOpen(false)}
                    onImageCropped={(file, previewUrl) => {
                        setProfilePicture(previewUrl);
                        formik.setFieldValue("profilePicture", file);
                    }}
                />
            ) : (

                <CatModal
                    open={open}
                    onClose={onClose}
                    sx={sx}
                >
                    <form onSubmit={formik.handleSubmit}>

                        <Typography variant="h6" gutterBottom>{t("profile.editProfile")}</Typography>

                        <Box display="flex" flexDirection="column" gap={2} >
                            <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
                                {profilePicture ?
                                    <Box position="relative" display="inline-block">
                                        <img
                                            src={profilePicture}
                                            alt="Preview"
                                            style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover" }}
                                        />
                                        <IconButton
                                            size="small"
                                            onClick={() => {
                                                setProfilePicture(null)
                                                formik.setFieldValue("profilePicture", null);
                                            }}
                                            sx={{
                                                position: 'absolute',
                                                top: 0,
                                                right: 0,
                                                backgroundColor: 'white',
                                                '&:hover': { backgroundColor: 'grey.200' },
                                                transform: 'translate(25%, -25%)',
                                            }}
                                        >
                                            <CloseIcon fontSize="small" />
                                        </IconButton>
                                    </Box>
                                    :
                                    <CatAvatar
                                        src={user ? user.profilePicture : null}
                                        sx={{ width: 80, height: 80 }}
                                    />
                                }
                                <Button
                                    variant="outlined"
                                    component="label"
                                    onClick={() => setModalOpen(true)}
                                >
                                    {t("profile.changePicture")}
                                </Button>
                            </Box>

                            <TextField
                                name="username"
                                label={t("profile.name")}
                                variant="outlined"
                                fullWidth
                                value={formik.values.username}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.username && Boolean(formik.errors.username)}
                                helperText={formik.touched.username && formik.errors.username}
                            />
                            <TextField
                                name="email"
                                label={t("profile.email")}
                                variant="outlined"
                                fullWidth
                                disabled
                                value={formik.values.email}
                            />

                            {user?.provider === "local" && <>
                                <TextField
                                    name="password"
                                    label={t("profile.currentPassword")}
                                    variant="outlined"
                                    type="password"
                                    fullWidth
                                    value={formik.values.password}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.password && Boolean(formik.errors.password)}
                                    helperText={formik.touched.password && formik.errors.password}
                                />
                                <TextField
                                    name="newPassword"
                                    label={t("profile.newPassword")}
                                    variant="outlined"
                                    type="password"
                                    disabled={!formik.values.password}
                                    fullWidth
                                    value={formik.values.newPassword}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.newPassword && Boolean(formik.errors.newPassword)}
                                    helperText={formik.touched.newPassword && formik.errors.newPassword}
                                />
                                <TextField
                                    name="repeatPassword"
                                    label={t("profile.repeatNewPassword")}
                                    variant="outlined"
                                    type="password"
                                    disabled={!formik.values.password}
                                    fullWidth
                                    value={formik.values.repeatPassword}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.repeatPassword && Boolean(formik.errors.repeatPassword)}
                                    helperText={formik.touched.repeatPassword && formik.errors.repeatPassword}
                                />
                            </>}

                            <Box display="flex" justifyContent="flex-end" gap={2} mt={2}>
                                <Button variant="outlined" onClick={onClose}>{t("common.cancel")}</Button>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={!formik.isValid || uploadMutation.isPending}
                                >
                                    {uploadMutation.isPending ? <CircularProgress size={24} color="inherit" /> : <>{t("common.save")}</>}
                                </Button>
                            </Box>
                        </Box>
                    </form>
                </CatModal>
            )}
        </>
    )
}
