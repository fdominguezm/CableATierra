import { ArrowBack, Chat, Close } from '@mui/icons-material';
import { Button, Card, CardContent, CardHeader, IconButton, useTheme } from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ChatConversation from 'src/features/sse/ChatConversation';
import ChatList from 'src/features/sse/ChatList';
import SendMessageForm from 'src/features/sse/SendMessageForm';
import ChatSummary from 'src/models/Chat';
import { SseMessage } from 'src/models/Message';
import { useMessageService } from 'src/services/useMessageService';

export default function SseView() {
    const userId = 1;
    const [isOpen, setIsOpen] = useState(false);
    const theme = useTheme();
    const {t} = useTranslation();

    const messageService = useMessageService();


    const [chatList, setChatList] = useState<ChatSummary[]>([]);
    const [messagesByUser, setMessagesByUser] = useState<Record<number, SseMessage[]>>({});
    const [activeChat, setActiveChat] = useState<number | null>(null);

    const loadMessages = async (participantId: number) => {
        const msgs = await messageService.getMessages(userId, participantId);
        setMessagesByUser((prev) => ({
            ...prev,
            [participantId]: msgs.content,
        }));
    };

    const handleSelectChat = (participantId: number) => {
        setActiveChat(participantId);
        if (!messagesByUser[participantId]) {
            loadMessages(participantId);
        }
    };

    useEffect(() => {
        const fill = async () => {
            try {
                const response = await messageService.getLastChats(userId);
                setChatList(response.content || []);
            } catch (error) {
                console.error("Failed to fetch chat list:", error);
            }
        };

        if (userId) {
            fill();
        }

        const es = new EventSource(`http://localhost:8080/api/sse/subscribe?userId=${userId}`);

        es.onopen = () => console.log(">>> Connection opened!");
        es.onerror = (e) => {
            console.log("ERROR!", e);
            es.close();
        };

        es.addEventListener("new-message", (event: MessageEvent) => {
            const message = JSON.parse(event.data) as SseMessage;
            const otherUserId = message.senderId === userId ? message.receiverId : message.senderId;

            setMessagesByUser(prev => {
                const existing = prev[otherUserId] || [];
                return {
                    ...prev,
                    [otherUserId]: [...existing, message],
                };
            });

            setChatList(prev => {
                const existingChat = prev.find(c => c.participantId === otherUserId);

                if (existingChat) {
                    // Update latest message and move to top
                    const updated = prev
                        .map(c => c.participantId === otherUserId ? { ...c, message: message } : c)
                        .sort((a, b) => new Date(b.message.timestamp).getTime() - new Date(a.message.timestamp).getTime());
                    return updated;
                } else {
                    // New conversation
                    return [
                        { participantId: otherUserId, message: message },
                        ...prev,
                    ];
                }
            });


            // Optional: Auto-select the chat if it's currently open or a new conversation
            if (!messagesByUser[otherUserId]) {
                loadMessages(otherUserId);
            }
        });


        return () => es.close();
    }, [userId]);


    return (
        <div style={{ position: "fixed", bottom: 16, right: 16, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <SendMessageForm userId={1}></SendMessageForm>
            {isOpen ?
                <Card style={{ width: 320, height: 400, display: "flex", flexDirection: "column", boxShadow: "0px 4px 10px rgba(0,0,0,0.2)", borderRadius: 10 }}>
                    <CardHeader
                        action={<IconButton onClick={() => setIsOpen(false)}><Close /></IconButton>}
                        style={{ borderBottom: `1px solid ${theme.palette.primary.main}` }}
                        title={
                            activeChat === null ? (
                                t("chats.title")
                            ) : (
                                <div style={{ display: "flex", alignItems: "center" }}>
                                    <IconButton onClick={() => {
                                        setActiveChat(null);
                                    }}>
                                        <ArrowBack />
                                    </IconButton>
                                    {
                                        activeChat
                                    }

                                </div>
                            )
                        }

                    />
                    <CardContent
                        style={{ flex: 1, overflowY: "auto", padding: 0 }}
                    >
                        {activeChat ? (
                            <ChatConversation
                                userId={userId}
                                participantId={activeChat}
                                messages={messagesByUser[activeChat] || []}
                            />
                        ) : (
                            <ChatList
                                chatList={chatList}
                                activeChat={activeChat}
                                onSelectChat={handleSelectChat}
                            />
                        )}
                    </CardContent>
                </Card> :
                <Button
                    variant="contained"
                    color="primary"
                    style={{ borderRadius: "50%", minWidth: 56, minHeight: 56 }}
                    onClick={() => setIsOpen(true)}
                >
                    <Chat />
                </Button>
            }
        </div>
        // <div>
        //     <h1>Messaging App</h1>
        //     <SendMessageForm userId={userId} />
        //     <ChatApp userId={userId} />
        // </div>
    );
}




