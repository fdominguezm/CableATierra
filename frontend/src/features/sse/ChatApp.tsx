import React, { useEffect, useState } from 'react';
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
  }, [userId]);

  return (
    <Box display="flex" height="100vh">
      <ChatList
        chatList={chatList}
        activeChat={activeChat}
        onSelectChat={handleSelectChat}
      />
      <Box flex={1}>
        {activeChat ? (
          <ChatConversation
            userId={userId}
            participantId={activeChat}
            messages={messagesByUser[activeChat] || []}
          />
        ) : (
          <Box display="flex" justifyContent="center" alignItems="center" height="100%">
            Select a chat to view messages
          </Box>
        )}
      </Box>
    </Box>
  )
}


// const ChatApp: React.FC<Props> = ({ userId }) => {
//   const [messages, setMessages] = useState<SseMessageDTO[]>([]);
//   const [activeChat, setActiveChat] = useState<string | null>(null);
//   const [lastRead, setLastRead] = useState<{ [participantId: string]: Date }>({});

//   const handleSelectChat = (participantId: string) => {
//     setActiveChat(participantId);
//     setLastRead((prev) => ({
//       ...prev,
//       [participantId]: new Date(), // mark as read now
//     }));
//   };



//   useEffect(() => {
//     const es = new EventSource(`http://localhost:8080/api/sse/subscribe?userId=${userId}`);

//     es.onopen = () => console.log(">>> Connection opened!");
//     es.onerror = (e) => {
//       console.log("ERROR!", e);
//       es.close();
//     };

//     es.addEventListener("new-message", (event: MessageEvent) => {
//       const message = JSON.parse(event.data) as SseMessageDTO;
//       setMessages((prev) => {
//         const seen = new Set(prev.map(m => m.id));
//         return seen.has(message.id) ? prev : [...prev, message];
//       });
//     });

//     return () => es.close();
//   }, [userId]);

//   return (
//     <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
//       <ChatList userId={userId} messages={messages} lastRead={lastRead} onSelect={handleSelectChat} />
//       {activeChat ? (
//         <ChatConversation userId={userId} participantId={activeChat} messages={messages} />
//       ) : (
//         <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//           <p>Select a chat to view conversation</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ChatApp;
