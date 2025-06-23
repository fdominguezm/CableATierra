import { IconButton, InputAdornment, TextField, useTheme } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next';
import CatButton from 'src/components/design/CatButton';
import { MessageForm, useMessageService } from 'src/services/useMessageService';
import ChatMessage from './ChatMessage';
import { Send } from '@mui/icons-material';
import { Message } from 'src/models/Message';

interface ChatWithUserProps {
    userId: number;
    participantId: number;
    messages: Message[];
    lastPage: boolean;
    loadMore: (user: number, message: number) => void;
}

export default function ChatWithUser({
    userId, participantId, messages, lastPage, loadMore
}: ChatWithUserProps) {

    const theme = useTheme();
    const { t } = useTranslation();
    const messageService = useMessageService()

    const [value, setValue] = useState('');


    const sortedMessages = [...messages].sort(
        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );

    const mutation = useMutation({
        mutationFn: async (content: string) => {
            if (content.trim() === "") return;

            const newMessage: MessageForm = {
                receiverId: participantId,
                content: content.trim(),
            };
            return await messageService.sendMessage(newMessage);
        },
        onSuccess: () => {
            setValue("");
        },
    });

    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);


    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            {sortedMessages.length == 0 ?
                <div style={{ flex: 1, padding: 8, overflowY: "auto", display: "flex", flexDirection: "column" }}>
                    <p style={{ textAlign: "center", color: "gray", padding: 16 }}>{t("chats.no-messages")}</p>
                </div> :
                <div
                    style={{
                        flex: 1,
                        padding: 8,
                        overflowY: "auto",
                        display: "flex",
                        flexDirection: "column"
                    }}
                >
                    {!lastPage &&
                        <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
                            <CatButton onClick={() => loadMore(participantId, sortedMessages[0].id)}>
                                {t("project.view.load")}
                            </CatButton>
                        </div>
                    }
                    {sortedMessages.map((msg) => {
                        const isMine = msg.senderId === userId;
                        return (
                            <ChatMessage
                                messageId={msg.id}
                                isMine={isMine}
                                content={msg.content}
                                timestamp={msg.timestamp}
                            />
                        );
                    })}
                    <div ref={bottomRef} />
                </div>
            }
            <div style={{ display: "flex", alignItems: "center", padding: "8px", borderTop: `1px solid ${theme.palette.divider}` }}>
                <TextField
                    fullWidth
                    placeholder={t("chats.send-message")}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && mutation.mutate(value)}// && commentMutation.mutate(value)}
                    style={{ backgroundColor: "#f5f5f5", borderRadius: 20 }}
                    disabled={mutation.isPending}
                    slotProps={{
                        input: {
                            endAdornment:
                                <InputAdornment position="end">
                                    <IconButton
                                        color="primary"
                                        onClick={() => mutation.mutate(value)}//commentMutation.mutate(value)}
                                        disabled={!/\S/.test(value)}
                                    >
                                        <Send />
                                    </IconButton>
                                </InputAdornment>
                        },
                    }}
                />
            </div>
        </div>
    );
}
