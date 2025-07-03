import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Stack,
} from "@mui/material";
import CatButton from "src/components/design/CatButton";
import { useTranslation } from "react-i18next";

interface ConfirmModalProps {
  open: boolean;
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const { t } = useTranslation();

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
      <DialogTitle textAlign="center">{title || t("common.confirmation")}</DialogTitle>
      <DialogContent>
        <Typography textAlign="center" gutterBottom>
          {message}
        </Typography>
        <Stack direction="row" spacing={2} mt={3} justifyContent="center">
          <CatButton variant="contained" onClick={onConfirm}>
            {confirmLabel || t("common.confirm")}
          </CatButton>
          <CatButton variant="outlined" onClick={onCancel}>
            {cancelLabel || t("common.cancel")}
          </CatButton>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
