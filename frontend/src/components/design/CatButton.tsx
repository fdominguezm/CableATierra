import { Theme } from "@emotion/react";
import { Button, SxProps, useTheme, ButtonProps } from "@mui/material";
import { PropsWithChildren } from "react";

export interface CatButtonProps extends PropsWithChildren<ButtonProps> {
    sx?: SxProps<Theme>;
    variant?: "contained" | "outlined";
}

export default function CatButton({ children, sx, variant = "contained", ...props }: CatButtonProps) {
    const theme = useTheme();

    const baseSx: SxProps<Theme> =
        variant === "contained"
            ? {
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                "&:hover": {
                    backgroundColor: theme.palette.primary.dark,
                },
            }
            : {
                borderColor: theme.palette.primary.main,
                color: theme.palette.primary.main,
                "&:hover": {
                    borderColor: theme.palette.primary.dark,
                    backgroundColor: theme.palette.action.hover,
                },
            };

    return (
        <Button
            variant={variant}
            sx={{
                ...baseSx,
                borderRadius: 6,
                ...sx,
            }}
            {...props}
        >
            {children}
        </Button>
    );
}
