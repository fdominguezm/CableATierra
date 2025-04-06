import { Box, Typography } from '@mui/material'

interface ProgressBarProps {
    currentAmount: number,
    minAmount: number,
    maxAmount: number
}


export default function ProgressBar({ currentAmount, minAmount, maxAmount }: ProgressBarProps) {

    const formatNumber = (num: number): string => {
        const format = (value: number, decimals: number) => {
            const factor = Math.pow(10, decimals);
            const floored = Math.floor(value * factor) / factor;
            return floored.toFixed(decimals).replace(/\.?0+$/, "");
        };
    
        if (num >= 1_000_000) {
            return format(num / 1_000_000, 2) + "M";
        } else if (num >= 1_000) {
            return format(num / 1_000, 1) + "K";
        }
        return num.toString();
    };
    
    

    const minWidth = minAmount / maxAmount < 0.2
        ? 20
        : minAmount / maxAmount > 0.99
            ? 99
            : (minAmount / maxAmount) * 100


    const currentWidth = currentAmount > minAmount
        ? currentAmount >= maxAmount
            ? 100
            : currentAmount / maxAmount > 0.99
                ? 99
                : currentAmount / maxAmount < 0.2
                    ? 20
                    : currentAmount / maxAmount * 100
        : (currentAmount/minAmount) * minWidth < 10
            ? 1000/minWidth
            : currentAmount/minAmount * 100

    console.log(minWidth)
    console.log(currentWidth)

    return (
        <Box
            sx={{
                p: 2,
                width: "100%",
                display: "flex",
                alignItems: "center",
                position: "relative",
            }}
        >
            <Box
                sx={{
                    height: "36px",
                    borderRadius: "12px",
                    backgroundColor: "white",
                    border: "1px solid #FFE0D0",
                    width: "90%",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                }}
            >

                {currentAmount > minAmount ?
                    <>
                        <Box
                            sx={{
                                height: "100%",
                                borderRadius: "12px",
                                backgroundColor: "#FFA07A",
                                width: `${currentWidth}%`,
                                position: "relative",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "flex-end"
                            }}
                        >
                            {currentAmount < maxAmount &&
                                <Typography sx={{ mr: 1 }}>
                                    {formatNumber(currentAmount)}
                                </Typography>
                            }
                        </Box>
                    </> :
                    <>
                        {/* Min Amount */}
                        <Box
                            sx={{
                                height: "100%",
                                borderRadius: "12px",
                                backgroundColor: "rgba(255, 160, 122, 0.4)",
                                width: `${minWidth}%`,
                                position: "relative",
                                display: "flex",
                                alignItems: "center",
                            }}
                        >
                            {/* Current Amount */}
                            <Box
                                sx={{
                                    height: "100%",
                                    borderRadius: "12px",
                                    backgroundColor: "#FFA07A",
                                    width: `${currentWidth}%`,
                                    position: "relative",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "flex-end"
                                }}
                            >
                                {currentAmount < maxAmount &&
                                    <Typography sx={{ mr: 1 }}>
                                        {formatNumber(currentAmount)}
                                    </Typography>
                                }
                            </Box>
                        </Box>
                        {currentAmount < minAmount &&
                            <Typography sx={{ ml: 1 }}>
                                {formatNumber(minAmount)}
                            </Typography>
                        }
                    </>
                }



            </Box>


            <Typography sx={{ ml: 1 }}>
                {currentAmount < maxAmount ?
                    formatNumber(maxAmount) :
                    formatNumber(currentAmount)
                }
            </Typography>
        </Box>
    )
}
