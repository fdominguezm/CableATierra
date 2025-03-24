import React from "react";
import { Box, Typography } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface ErrorComponentProps {
  message?: string; // Mensaje de error opcional
  goBackTo?: string; // Ruta a la que regresar
}

const ErrorComponent: React.FC<ErrorComponentProps> = ({
  message,
  goBackTo = "/",
}) => {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh", // O ajusta al contenedor deseado
        textAlign: "center",
        padding: 2,
      }}
    >
      <ErrorOutlineIcon color="error" sx={{ fontSize: 80, mb: 2 }} />
      <Typography variant="h5" color="error" sx={{ mb: 1 }}>
        {message || "An error has occurred"}
      </Typography>
      <Typography
        variant="h6"
        component={Link}
        to={goBackTo}
        sx={{
          mt: 2,
          fontFamily: "monospace",
          fontWeight: 700,
          letterSpacing: ".3rem",
          color: "primary.main",
          textDecoration: "none",
          "&:hover": {
            color: "primary.dark",
          },
        }}
      >
        {t("profile.back")}
      </Typography>
    </Box>
  );
};

export default ErrorComponent;
