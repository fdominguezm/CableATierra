import { Theme } from "@emotion/react";
import { Card, Modal, SxProps, useTheme } from "@mui/material"
import { PropsWithChildren } from "react";

export interface CatModalProps extends PropsWithChildren {
    open: boolean
    onClose: () => void
    sx? : SxProps<Theme>;
}

export default function CatModal({ open, onClose, sx, children, ...props }: CatModalProps) {

    const theme = useTheme();

    return (
        <Modal
            open={open}
            onClose={onClose}
            slotProps={{
                backdrop: {
                    sx: {
                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    }
                }
            }}
        >
            <Card
                variant="outlined"
                sx={{
                    borderRadius: 3,
                    borderColor: theme.palette.primary.main,
                    boxShadow: theme.shadows[3],
                    mx: 'auto',
                    my: 4,
                    p: 2,
                    ...sx
                }}
                {...props}
                >
                    {children}
                </Card>
        </Modal>
    )
}
