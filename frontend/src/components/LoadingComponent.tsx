import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

interface LoadingComponentProps {
  message?: string; // Mensaje opcional para mostrar durante la carga
}

const LoadingComponent: React.FC<LoadingComponentProps> = ({ message }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh", // O ajusta al contenedor deseado
        textAlign: "center",
      }}
    >
      <CircularProgress color="primary" />
      {message && (
        <Typography variant="h6" sx={{ mt: 2 }}>
          {message}
        </Typography>
      )}
    </Box>
  );
};

export default LoadingComponent;
