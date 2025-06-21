import { useEffect, useState } from 'react';
import { SseMessage } from 'src/models/Message';
import { useMessageService } from 'src/services/useMessageService';
import { Box } from '@mui/material';
import ChatSummary from 'src/models/Chat';
import ChatList from 'src/features/sse/ChatList';
import ChatConversation from 'src/features/sse/ChatConversation';

interface Props {
  userId: number;
}

export default function ChatApp({ userId }: Props) {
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
    // <Box display="flex" height="100vh">
    // <Box flex={1}>
    <>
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
        // <Box display="flex" justifyContent="center" alignItems="center" height="100%">
        //   Select a chat to view messages
        // </Box>
      )}
    </>
    // </Box>
    // </Box>
  )
}