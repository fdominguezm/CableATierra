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



    // const queryClient = useQueryClient();

    // const { user } = useAuth();

    // const { t } = useTranslation();
    // const theme = useTheme();

    // const messageService = useMessageService();

    // const [message, setMessage] = useState("");

    // const [messages, setMessages] = useState<any[]>([]);
    // const [messagesPage, setMessagesPage] = useState(1);
    // const [messagesTotalPages, setMessagesTotalPages] = useState(1);

    // const messagesEndRef = useRef<HTMLDivElement>(null);


    // const { data: chatMessages, isLoading: isChatLoading, isError: isChatError, } = useQuery({
    //     queryFn: () => messageService.getChat(chatterId!, messagesPage),
    //     queryKey: ["chat", chatterId, messagesPage],
    //     enabled: !!chatterId,
    // });

    // useEffect(() => {
    //     if (chatterId && chatMessages) {
    //         setMessages((prev) =>
    //             messagesPage === 1 ? chatMessages.content : [...chatMessages.content, ...prev]
    //         );
    //         setMessagesTotalPages(chatMessages.totalPages);
    //     }
    // }, [chatMessages]);

    // const mutation = useMutation({
    //     mutationFn: (newMessage: MessageForm) => messageService.createMessage(newMessage),
    //     onSuccess: () => {
    //         if (chatterId) {
    //             queryClient.invalidateQueries({ queryKey: ["chat", chatterId] });
    //         }
    //     },
    // });


    // const handleSendMessage = () => {
    //     if (message.trim() === "" || !chatterId || !user?.id) return;

    //     const newMessage: MessageForm = {
    //         senderId: user.id,
    //         receiverId: chatterId,
    //         content: message,
    //     };

    //     const tempMessage = {
    //         ...newMessage,
    //         id: Date.now(),
    //     };

    //     setMessages((prev) => [...prev, tempMessage]);

    //     mutation.mutate(newMessage, {
    //         onSuccess: async () => {
    //             queryClient.invalidateQueries({ queryKey: ["chat", chatterId] });
    //         },
    //     });

    //     setMessage("");
    // };

    // useEffect(() => {
    //     if (messagesEndRef.current && messagesPage === 1) {
    //         messagesEndRef.current.scrollIntoView({ behavior: "auto" });
    //     }
    // }, [messages, messagesPage]);


    // if (isChatLoading) {
    //     return <LoadingComponent message={t("loading")} />;
    // }

    // if (isChatError) {
    //     return <ErrorComponent message={t("error.message")} goBackTo={"/"} />;
    // }

    // return (
    //     <div
    //         style={{ display: "flex", flexDirection: "column", height: "100%" }}>

    //         {messages.length == 0 ? (
    //             <div style={{ flex: 1, padding: 8, overflowY: "auto", display: "flex", flexDirection: "column" }}>
    //                 <p style={{ textAlign: "center", color: "gray", padding: 16 }}>{t("chats.no-messages")}</p>
    //             </div>
    //         ) : (
    //             <div

    //                 style={{
    //                     flex: 1,
    //                     padding: 8,
    //                     overflowY: "auto",
    //                     display: "flex",
    //                     flexDirection: "column"
    //                 }}
    //             >
    //                 {messagesPage < (messagesTotalPages ?? 1) && (
    //                     <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
    //                         <CatButton onClick={() => setMessagesPage(messagesPage + 1)}>
    //                             {t("project.view.load")}
    //                         </CatButton>
    //                     </div>
    //                 )}
    //                 {messages.map((msg) => {
    //                     const isMine = msg.senderId === user?.id;
    //                     return (
    //                         <ChatMessage
    //                             messageId={msg.id}
    //                             isMine={isMine}
    //                             content={msg.content}
    //                             timestamp={msg.timestamp}
    //                         />
    //                     );
    //                 })}
    //                 <div ref={messagesEndRef} />
    //             </div>
    //         )
    //         }
    //         <div style={{ display: "flex", alignItems: "center", padding: "8px", borderTop: `1px solid ${theme.palette.divider}` }}>
    //             <TextField
    //                 fullWidth
    //                 variant="outlined"
    //                 placeholder={t("chats.send-message")}
    //                 value={message}
    //                 onChange={(e) => setMessage(e.target.value)}
    //                 onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
    //                 style={{ backgroundColor: "#f5f5f5", borderRadius: 20 }}
    //                 InputProps={{
    //                     style: { borderRadius: 20 },
    //                     endAdornment: (
    //                         <InputAdornment position="end">
    //                             <IconButton
    //                                 color="primary"
    //                                 onClick={handleSendMessage}
    //                                 disabled={!/\S/.test(message)}
    //                             >
    //                                 <Send />
    //                             </IconButton>
    //                         </InputAdornment>
    //                     ),
    //                 }}
    //             />
    //         </div>
    //     </div >
    // )
}
