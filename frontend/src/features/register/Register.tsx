import { useAuth } from "src/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Snackbar,
  IconButton,
  SnackbarCloseReason,
  CircularProgress,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import PersonAddRoundedIcon from "@mui/icons-material/PersonAddRounded";
import CloseIcon from "@mui/icons-material/Close";
import { useFormik } from "formik";
import { useRegisterSchema } from "src/features/register/useRegisterSchema";
import { useMutation } from "@tanstack/react-query";

export default function Register() {

  const { t } = useTranslation();
  const { registerSchema } = useRegisterSchema();
  const navigate = useNavigate();
  const { handleRegister } = useAuth();

  const [open, setOpen] = useState(false);
  const [openUnknownError, setOpenUnknownError] = useState(false);

  const uploadMutation = useMutation({
    mutationFn: async () => {
      await handleRegister(
        formik.values.email,
        formik.values.username,
        formik.values.password,
        formik.values.repeatPassword
      )
    },
    onError: (error: any) => {
      if (error.response && error.response.status === 400) {
        setOpen(true);
      } else {
        setOpenUnknownError(true);
      }
    },
    onSuccess: () => navigate("/")
  })

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      repeatPassword: "",
    },
    validationSchema: registerSchema,
    onSubmit: () => {
      uploadMutation.mutate()
    }
  })

  // For the snackbar
  const handleClose = (
    _event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
    setOpenUnknownError(false);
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
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <form onSubmit={formik.handleSubmit}>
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
          }}
        >
          <PersonAddRoundedIcon
            sx={{ fontSize: 100, color: "primary.main", mb: 2 }}
          />

          <Typography variant="h5" component="h1" sx={{ mb: 2 }} align="center">
            {t("register.text")}
          </Typography>

          <TextField
            name="username"
            label={t("register.username")}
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
            label={t("register.email")}
            variant="outlined"
            fullWidth
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
          <TextField
            name="password"
            label={t("register.password")}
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
            name="repeatPassword"
            label={t("register.repeat-password")}
            variant="outlined"
            type="password"
            fullWidth
            value={formik.values.repeatPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.repeatPassword && Boolean(formik.errors.repeatPassword)}
            helperText={formik.touched.repeatPassword && formik.errors.repeatPassword}
          />
          <Box
            display='flex'
            flexDirection='row'
            justifyContent="space-between"
            alignItems="center"
          >
            <Box
              pr={2}
            >
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                disabled={!formik.isValid || uploadMutation.isPending}
              >
                {uploadMutation.isPending ? <CircularProgress size={24} color="inherit" /> : <>{t("register.title")}</>}
              </Button>
            </Box>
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
        </Box>
      </form>

      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        message={t("register.errors.email.exists")}
        action={action}
        sx={{
          position: "relative",
          bottom: -40, // Move it below the box
          "& .MuiSnackbarContent-root": {
            backgroundColor: "red",
            color: "white",
            justifyContent: "center",
          },
        }}
      />
      <Snackbar
        open={openUnknownError}
        autoHideDuration={6000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        message={t("register.errors.unknown")}
        action={action}
        sx={{
          position: "relative",
          bottom: -40, // Move it below the box
          "& .MuiSnackbarContent-root": {
            backgroundColor: "red",
            color: "white",
            justifyContent: "center",
          },
        }}
      />
    </Container>
  );
}
