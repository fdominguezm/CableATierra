import { Box, Button, CircularProgress, Container, IconButton, Snackbar, SnackbarCloseReason, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "src/contexts/AuthContext";
import CloseIcon from "@mui/icons-material/Close";
import { useTranslation } from "react-i18next";
import axios from "axios";


export default function Verify() {

    const [tokenParams] = useSearchParams();
    const [token, setToken] = useState(tokenParams.get('token') || "");
    const [email, setEmail] = useState("");

    const [open, setOpen] = useState(false);
    const [success, setSuccess] = useState(false);
    const [loadingVerify, setLoadingVerify] = useState(false);
    const [loadingResend, setLoadingResend] = useState(false);
    const [openUnkownError, setOpenUnkownError] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");


    const { t } = useTranslation();
    const { handleVerify, handleResend } = useAuth();
    const navigate = useNavigate();

    const handleSendVerify = async () => {
        if (token.trim() === "") return;

        setLoadingVerify(true);
        try {
            await handleVerify(token);
            setLoadingVerify(false)
            navigate("/");
        } catch (err: any) {
            if (axios.isAxiosError(err)) {
                if (err.response?.status === 400) {
                    setSnackbarMessage(t('verify.errors.token'));
                    setOpen(true);
                } else {
                    setOpenUnkownError(true);
                }
            }
        }
        setLoadingVerify(false);
    };

    const handleReSend = async () => {
        if (email.trim() === "") return;

        setLoadingResend(true);
        try {
            await handleResend(email);
            setSnackbarMessage(t('verify.resend.success'));
            setSuccess(true)
            setOpen(true);
        } catch (err: any) {
            if (axios.isAxiosError(err)) {
                if (err.response?.status === 400) {
                    setSnackbarMessage(t('verify.errors.email'));
                    setOpen(true);
                } else if (err.response?.status === 401) {
                    setSnackbarMessage(t('verify.errors.verified'));
                    setSuccess(true)
                    setOpen(true);
                } else {
                    setOpenUnkownError(true);
                }
            }
        }
        setLoadingResend(false);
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
        <Container>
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
                        {t('verify.token.title')}
                    </Typography>
                    <Typography sx={{ mb: 2 }} align="center">
                        {t('verify.token.subtitle')}
                    </Typography>
                    <TextField
                        label={t('verify.token.label')}
                        variant="outlined"
                        name="email"
                        fullWidth
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                    />
                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={handleSendVerify}
                        disabled={token.trim() == "" || loadingResend || loadingVerify}
                    >
                        {!loadingVerify ? t('verify.token.button') : <CircularProgress />}
                    </Button>

                </Box>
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
                        {t('verify.resend.title')}
                    </Typography>
                    <Typography sx={{ mb: 2 }} align="center">
                        {t('verify.resend.subtitle')}
                    </Typography>
                    <TextField
                        label={t('verify.resend.label')}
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
                        onClick={handleReSend}
                        disabled={email.trim() == "" || loadingResend || loadingVerify}
                    >
                        {!loadingResend ? t('verify.resend.button') : <CircularProgress />}
                    </Button>
                </Box>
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
        </Container>
    )
}
