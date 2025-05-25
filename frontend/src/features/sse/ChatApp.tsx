import React, { useEffect, useState } from 'react';
import { ChatList } from './ChatList';
import { ChatConversation } from './ChatConversation';
import { SseMessageDTO } from 'src/features/sse/SseMessageDto';

interface Props {
  userId: string;
}

const ChatApp: React.FC<Props> = ({ userId }) => {
  const [messages, setMessages] = useState<SseMessageDTO[]>([]);
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [lastRead, setLastRead] = useState<{ [participantId: string]: Date }>({});

  const handleSelectChat = (participantId: string) => {
    setActiveChat(participantId);
    setLastRead((prev) => ({
      ...prev,
      [participantId]: new Date(), // mark as read now
    }));
  };



  useEffect(() => {
    const es = new EventSource(`http://localhost:8080/api/sse/subscribe?userId=${userId}`);

    es.onopen = () => console.log(">>> Connection opened!");
    es.onerror = (e) => {
      console.log("ERROR!", e);
      es.close();
    };

    es.addEventListener("new-message", (event: MessageEvent) => {
      const message = JSON.parse(event.data) as SseMessageDTO;
      setMessages((prev) => [...prev, message]);
    });

    return () => es.close();
  }, [userId]);

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
      <ChatList userId={userId} messages={messages} lastRead={lastRead} onSelect={handleSelectChat} />
      {activeChat ? (
        <ChatConversation userId={userId} participantId={activeChat} messages={messages} />
      ) : (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p>Select a chat to view conversation</p>
        </div>
      )}
    </div>
  );
};

export default ChatApp;
