import { Theme } from '@emotion/react';
import { ButtonProps, Chip, SxProps } from '@mui/material'
import React, { PropsWithChildren } from 'react'
import { ChipProps } from '@mui/material';


type CatTagProps = {
    key: number;
    label: string;
    color?: ChipProps['color'];
    variant?: ChipProps['variant'];
    onClick: () => void;
};

const CatTag: React.FC<CatTagProps> = ({
    key,
    label,
    color,
    variant,
    onClick
}) => {
    return (
        <>
            <Chip
                key={key}
                label={label}
                clickable
                color={color}
                variant={variant}
                onClick={onClick}
            />
        </>
    )
}

export default CatTag;

