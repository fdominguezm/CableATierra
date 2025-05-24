import React from 'react';
import { SseMessageDTO } from 'src/features/sse/SseMessageDto';

interface ChatConversationProps {
  userId: string;
  participantId: string;
  messages: SseMessageDTO[];
}

export const ChatConversation: React.FC<ChatConversationProps> = ({ userId, participantId, messages }) => {
  const conversation = messages
    .filter(
      (msg) =>
        (msg.senderId === userId && msg.receiverId === participantId) ||
        (msg.senderId === participantId && msg.receiverId === userId)
    )
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  return (
    <div style={{ flex: 1, padding: '1rem' }}>
      <h3>Conversation with {participantId}</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {conversation.map((msg) => (
          <li
            key={msg.id}
            style={{
              textAlign: msg.senderId === userId ? 'right' : 'left',
              background: msg.senderId === userId ? '#e1f5fe' : '#fce4ec',
              marginBottom: '8px',
              padding: '8px',
              borderRadius: '8px',
            }}
          >
            <div>{msg.content}</div>
            <small>{new Date(msg.timestamp).toLocaleTimeString()}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};
