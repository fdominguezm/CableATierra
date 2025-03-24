import { useAuth } from "../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Grid,
  Snackbar,
  IconButton,
  SnackbarCloseReason,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import PersonAddRoundedIcon from "@mui/icons-material/PersonAddRounded";
import * as yup from "yup";
// import { useUserService } from "@/services/useUserService";
// import { useApi } from "@/services/useApi";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";

export default function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    repeatPassword: "",
  });
  const [formErrors, setFormErrors] = useState({
    username: "",
    email: "",
    password: "",
    repeatPassword: "",
  });
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [openUnkownError, setOpenUnkownError] = useState(false);

  const userSchema = yup.object().shape({
    username: yup
      .string()
      .required(t("register.errors.username.required"))
      .min(6, t("register.errors.username.minimum")),
    email: yup
      .string()
      .required(t("register.errors.email.required"))
      .email(t("register.errors.email.format")),
    password: yup
      .string()
      .required(t("register.errors.password.required"))
      .min(8, t("register.errors.password.minimum")),
    repeatPassword: yup
      .string()
      .required(t("register.errors.repeat-password.required"))
      .oneOf([yup.ref("password")], t("register.errors.repeat-password.match")),
  });

  const navigate = useNavigate();
  const { handleEmailPasswordLogin,handleRegister } = useAuth();
  // const api = useApi();
  // const userService = useUserService(api);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" })); // Clear error when user types
  };

  const handleRegisterData = async () => {
    try {
      // Validate form data with Yup schema
      await userSchema.validate(formData, { abortEarly: false });

      // Clear errors
      setFormErrors({
        username: "",
        email: "",
        password: "",
        repeatPassword: "",
      });

      await handleRegister(
        formData.email,
        formData.username,
        formData.password,
        formData.repeatPassword
      );

      navigate(`/`);
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        // Initialize the errors object with the same shape as formErrors
        const errors: {
          username: string;
          email: string;
          password: string;
          repeatPassword: string;
        } = {
          username: "",
          email: "",
          password: "",
          repeatPassword: "",
        };

        err.inner.forEach((error) => {
          if (error.path)
            errors[error.path as keyof typeof errors] = error.message;
        });

        setFormErrors(errors); // Update error state
      }
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 400) {
          setOpen(true);
        } else {
          setOpenUnkownError(true);
        }
      }
    }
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
          value={formData.username}
          onChange={handleChange}
          error={!!formErrors.username}
          helperText={formErrors.username}
        />
        <TextField
          name="email"
          label={t("register.email")}
          variant="outlined"
          fullWidth
          value={formData.email}
          onChange={handleChange}
          error={!!formErrors.email}
          helperText={formErrors.email}
        />
        <TextField
          name="password"
          label={t("register.password")}
          variant="outlined"
          type="password"
          fullWidth
          value={formData.password}
          onChange={handleChange}
          error={!!formErrors.password}
          helperText={formErrors.password}
        />
        <TextField
          name="repeatPassword"
          label={t("register.repeat-password")}
          variant="outlined"
          type="password"
          fullWidth
          value={formData.repeatPassword}
          onChange={handleChange}
          error={!!formErrors.repeatPassword}
          helperText={formErrors.repeatPassword}
        />

        <Grid container spacing={2} justifyContent="center" alignItems="center">
          <Grid item>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={handleRegisterData}
            >
              {t("register.title")}
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant="outlined"
              color="primary"
              fullWidth
              component={Link}
              to="/login"
            >
              {t("login.title")}
            </Button>
          </Grid>
        </Grid>
      </Box>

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
        open={openUnkownError}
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
