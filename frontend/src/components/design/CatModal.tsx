import { Theme } from "@emotion/react";
import { Card, IconButton, Modal, SxProps, useTheme, Box } from "@mui/material";
import { PropsWithChildren } from "react";
import CloseIcon from "@mui/icons-material/Close";

export interface CatModalProps extends PropsWithChildren {
  open: boolean;
  onClose: () => void;
  sx?: SxProps<Theme>;
  disableEscapeKeyDown?: boolean;
  disableBackdropClick?: boolean;
}

export default function CatModal({
  open,
  onClose,
  sx,
  children,
  disableEscapeKeyDown = false,
  disableBackdropClick = false,
  ...props
}: CatModalProps) {
  const theme = useTheme();

  // Permitir cierre solo si no están deshabilitados ambos
  const isClosable = !disableEscapeKeyDown && !disableBackdropClick;

  return (
    <Modal
      open={open}
      onClose={isClosable ? onClose : () => {}}
      disableEscapeKeyDown={disableEscapeKeyDown}
      // No existe disableBackdropClick, así que lo manejamos manualmente con onClose
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(0, 0, 0, 0.2)",
          },
          onClick: disableBackdropClick ? (e) => e.stopPropagation() : onClose,
        },
      }}
    >
      <Box
        onClick={(e) => e.stopPropagation()} // Evitar cierre al hacer click dentro
        sx={{
          position: "relative",
          display: "flex",
          justifyContent: "center",
          mx: "auto",
          my: 4,
          ...sx,
        }}
      >
        <Card
          variant="outlined"
          sx={{
            borderRadius: 3,
            borderColor: theme.palette.primary.main,
            boxShadow: theme.shadows[3],
            p: 2,
            width: "100%",
            maxWidth: "1000px",
          }}
          {...props}
        >
          {/* Botón de cierre en esquina */}
          {isClosable && (
            <IconButton
              onClick={onClose}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                color: theme.palette.grey[600],
              }}
            >
              <CloseIcon />
            </IconButton>
          )}
          {children}
        </Card>
      </Box>
    </Modal>
  );
}
