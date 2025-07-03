import { Box, Button, CircularProgress, IconButton, Snackbar, SnackbarCloseReason, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "src/contexts/AuthContext";
import CloseIcon from "@mui/icons-material/Close";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { useFormik } from "formik";
import * as yup from "yup";
import { useMutation } from "@tanstack/react-query";


export default function Password() {

    const [tokenParams] = useSearchParams();
    const [email, setEmail] = useState("");

    const [open, setOpen] = useState(false);
    const [success, setSuccess] = useState(false);
    const [loadingReset, setLoadingReset] = useState(false);
    const [loadingForgot, setLoadingForgot] = useState(false);
    const [openUnkownError, setOpenUnkownError] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    const { t } = useTranslation();
    const { handleForgotPassword, handleResetPassword } = useAuth();
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            token: tokenParams.get('token') || "",
            password: "",
            repeatPassword: ""
        },
        validationSchema: yup.object().shape({
            token: yup.string().required(t('password.reset.required')),
            password: yup
                .string()
                .required(t("register.errors.password.required"))
                .min(8, t("register.errors.password.minimum")),
            repeatPassword: yup
                .string()
                .required(t("register.errors.repeat-password.required"))
                .oneOf([yup.ref("password")], t("register.errors.repeat-password.match")),
        }),
        onSubmit: () => {
            if (formik.values.token.trim() === "") return;
            uploadMutation.mutate();
        }
    })

    const uploadMutation = useMutation({
        mutationFn: async () => {
            setLoadingReset(true)
            await handleResetPassword(
                formik.values.token,
                formik.values.password,
                formik.values.repeatPassword
            )
        },
        onError: (error: any) => {
            setLoadingReset(false);
            if (error.response?.status === 400) {
                setSnackbarMessage(t('password.reset.error'));
                setOpen(true);
            } else {
                setOpenUnkownError(true);
            }
        },
        onSuccess: () => {
            setLoadingReset(false);
            setSnackbarMessage(t('password.reset.success'));
            setSuccess(true)
            setOpen(true);
            navigate("/login")
        }
    })

    const handleForgot = async () => {
        if (email.trim() === "") return;

        setLoadingForgot(true);
        try {
            await handleForgotPassword(email);
            setSnackbarMessage(t('password.forgot.success'));
            setSuccess(true)
            setOpen(true);
        } catch (err: any) {
            if (axios.isAxiosError(err)) {
                if (err.response?.status === 400) {
                    setSnackbarMessage(t('password.forgot.error'));
                    setOpen(true);
                }
            } else {
                setOpenUnkownError(true);
            }
        }
        setLoadingForgot(false);
    };



    // For the snackbar
    const handleClose = (
        _event: React.SyntheticEvent | Event,
        reason?: SnackbarCloseReason
    ) => {
        if (reason === "clickaway") {
            return;
        }

        setOpen(false);
        setOpenUnkownError(false);
        setSuccess(false);
        setSnackbarMessage("");
    };

    const action = (
        <React.Fragment>
            <IconButton
                size="small"
                aria-label="close"
                color="inherit"
                onClick={handleClose}
            >
                <CloseIcon fontSize="small" />
            </IconButton>
        </React.Fragment>
    );

    return (
        <>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    gap: 4,
                    flexWrap: "wrap", // Allows stacking on small screens
                    mt: 10,
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 2,
                        padding: 4,
                        border: "1px solid #ccc",
                        borderRadius: 2,
                        boxShadow: 2,
                        flex: 1,
                        maxWidth: 400,
                    }}
                >
                    <Typography variant="h5" component="h1" align="center">
                        {t('password.forgot.title')}
                    </Typography>
                    <Typography sx={{ mb: 2 }} align="center">
                        {t('password.forgot.subtitle')}
                    </Typography>
                    <TextField
                        label={t('password.forgot.label')}
                        variant="outlined"
                        name="email"
                        fullWidth
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={handleForgot}
                        disabled={email.trim() == "" || loadingForgot || loadingReset}
                    >
                        {!loadingForgot ? t('password.forgot.button') : <CircularProgress />}
                    </Button>
                    <Button
                        variant="outlined"
                        color="primary"
                        fullWidth
                        component={Link}
                        to="/login"
                    >
                        {t("login.title")}
                    </Button>
                </Box>
                <form onSubmit={formik.handleSubmit} style={{ flex: 1, maxWidth: 400 }}>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 2,
                            padding: 4,
                            border: "1px solid #ccc",
                            borderRadius: 2,
                            boxShadow: 2,
                            width: "100%",
                        }}
                    >
                        <Typography variant="h5" component="h1" sx={{ mb: 2 }} align="center">
                            {t('password.reset.title')}
                        </Typography>
                        <TextField
                            label={t('password.reset.token')}
                            variant="outlined"
                            name="token"
                            fullWidth
                            value={formik.values.token}
                            onChange={formik.handleChange}
                            error={formik.touched.token && Boolean(formik.errors.token)}
                            helperText={formik.touched.token && formik.errors.token}
                        />
                        <TextField
                            label={t('password.reset.password')}
                            variant="outlined"
                            name="password"
                            type="password"
                            fullWidth
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.password && Boolean(formik.errors.password)}
                            helperText={formik.touched.password && formik.errors.password}
                        />
                        <TextField
                            label={t('password.reset.repeatPassword')}
                            variant="outlined"
                            name="repeatPassword"
                            type="password"
                            fullWidth
                            value={formik.values.repeatPassword}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.repeatPassword && Boolean(formik.errors.repeatPassword)}
                            helperText={formik.touched.repeatPassword && formik.errors.repeatPassword}
                        />
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            fullWidth
                            disabled={!formik.isValid || uploadMutation.isPending || loadingForgot
                            }
                        >
                            {!loadingReset ? t('password.reset.button') : <CircularProgress />}
                        </Button>
                    </Box>
                </form>
            </Box>
            <Snackbar
                open={open}
                autoHideDuration={6000}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                message={snackbarMessage}
                action={action}
                sx={{
                    position: "absolute",
                    bottom: -40, // Move it below the box
                    "& .MuiSnackbarContent-root": {
                        backgroundColor: success ? "green" : "red",
                        color: "white",
                        justifyContent: "center",
                    },
                }}
            />
            <Snackbar
                open={openUnkownError}
                autoHideDuration={6000}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                message={t("register.errors.unknown")}
                action={action}
                sx={{
                    position: "absolute",
                    bottom: -40, // Move it below the box
                    "& .MuiSnackbarContent-root": {
                        backgroundColor: "red",
                        color: "white",
                        justifyContent: "center",
                    },
                }}
            />
        </>
    )
}
