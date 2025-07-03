import { useAuth } from "../contexts/AuthContext";
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import * as yup from "yup";
import Snackbar, { SnackbarCloseReason } from "@mui/material/Snackbar";
import * as React from "react";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import GoogleIcon from '@mui/icons-material/Google';
import axios from "axios";

type RedirectLocationState = {
  redirectTo: Location;
};

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [formErrors, setFormErrors] = useState({
    email: "",
    password: "",
  });

  const [open, setOpen] = useState(false);
  const [openUnkownError, setOpenUnkownError] = useState(false);

  const { t } = useTranslation();

  const navigate = useNavigate();
  const { state: locationState } = useLocation();

  const { handleEmailPasswordLogin, user } = useAuth();

  const initiateOAuthLogin = () => {
    window.location.href = `${import.meta.env.VITE_BACKEND_URL}/oauth2/authorization/google`;
  };

  const userSchema = yup.object().shape({
    email: yup
      .string()
      .required(t("register.errors.email.required"))
      .email(t("register.errors.email.format")),
    password: yup.string().required(t("register.errors.password.required")),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" })); // Clear error when user types
  };


  const handleLogin = async () => {
    try {
      // Validate form data with Yup schema
      await userSchema.validate(formData, { abortEarly: false });

      // Clear errors
      setFormErrors({ email: "", password: "" });

      await handleEmailPasswordLogin(formData.email, formData.password);

      if (locationState) {
        // state is any by default
        const { redirectTo } = locationState as RedirectLocationState;
        navigate(`${redirectTo.pathname}${redirectTo.search}`);
      } else {
        navigate(`/`);
      }
    } catch (err: any) {
      if (err instanceof yup.ValidationError) {
        // Initialize the errors object with the same shape as formErrors
        const errors: { email: string; password: string } = {
          email: "",
          password: "",
        };

        err.inner.forEach((error) => {
          if (error.path)
            errors[error.path as keyof typeof errors] = error.message;
        });

        setFormErrors(errors); // Update error state
      }
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 401) {
          setOpen(true);
        } else if (err.response?.status === 403) {
          navigate("/verify");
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

  if (user) {
    return <Navigate to={"/"} />
  }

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
        <LoginRoundedIcon
          sx={{ fontSize: 100, color: "primary.main", mb: 1 }}
        />

        <Typography variant="h5" component="h1" sx={{ mb: 2 }} align="center">
          {t("login.text")}
        </Typography>
        <TextField
          label={t("login.email")}
          variant="outlined"
          name="email"
          fullWidth
          value={formData.email}
          onChange={handleChange}
          error={!!formErrors.email}
          helperText={formErrors.email}
        />
        <TextField
          label={t("login.password")}
          variant="outlined"
          type="password"
          name="password"
          fullWidth
          value={formData.password}
          onChange={handleChange}
          error={!!formErrors.password}
          helperText={formErrors.password}
        />
        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleLogin}
        >
          {t("login.title")}
        </Button>
        <Button
          variant="outlined"
          color="primary"
          fullWidth
          component={Link}
          to="/register"
        >
          {t("register.title")}
        </Button>
        <Typography variant="body2" align="right">
          <Link
            to="/password"
            color="inherit"
          >
            {t('register.forgot')}
          </Link>
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          fullWidth
          onClick={initiateOAuthLogin}
          sx={{ mt: 2 }}
          startIcon={<GoogleIcon fontSize="small" />}
        >
          {t("login.google")}
        </Button>

      </Box>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        message={t("login.invalid-credentials")}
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
