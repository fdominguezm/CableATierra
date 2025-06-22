import { Box, Typography } from '@mui/material';
import CatAvatar from 'src/components/design/CatAvatar';
import ChatSummary from 'src/models/Chat'

interface ChatSummaryComponentProps {
    chat: ChatSummary
}

export default function ChatSummaryComponent({ chat }: ChatSummaryComponentProps) {

    return (
        <>
            <Box>
                <CatAvatar src={chat.participant.profilePicture} />
            </Box>
            <Box
                sx={{
                    ml: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    lineHeight: 1,
                }}
            >
                <Box sx={{ pt: 2 }}>
                    <Typography
                        variant="subtitle1"
                        fontWeight="bold"
                        sx={{ lineHeight: 1 }}
                    >
                        {chat.participant.name}
                    </Typography>

                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                            lineHeight: 1
                        }}
                    >
                        {chat.message.content}
                    </Typography>
                </Box>
            </Box>
        </>
    )
}
