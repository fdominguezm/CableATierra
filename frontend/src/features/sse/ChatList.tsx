import React from 'react';
import { SseMessageDTO } from 'src/features/sse/SseMessageDto';

interface ChatListProps {
  userId: string;
  messages: SseMessageDTO[];
  lastRead: { [participantId: string]: Date };
  onSelect: (participantId: string) => void;
}

export const ChatList: React.FC<ChatListProps> = ({ userId, messages, lastRead, onSelect }) => {
  const messagesBySender: { [participantId: string]: SseMessageDTO[] } = {};

  for (const message of messages) {
    const participantId = message.senderId === userId ? message.receiverId : message.senderId;
    if (!messagesBySender[participantId]) {
      messagesBySender[participantId] = [];
    }
    messagesBySender[participantId].push(message);
  }

  const latestMessages = Object.entries(messagesBySender)
    .map(([participantId, msgs]) => {
      const latest = msgs.reduce((a, b) =>
        new Date(a.timestamp) > new Date(b.timestamp) ? a : b
      );
      return [participantId, latest] as [string, SseMessageDTO];
    })
    .sort(([, a], [, b]) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div style={{ width: '300px', borderRight: '1px solid #ccc', padding: '1rem' }}>
      <h3>Chats</h3>
      {latestMessages.map(([participantId, msg]) => {
        const unreadCount = messagesBySender[participantId].filter((m) =>
          m.senderId !== userId &&
          (!lastRead[participantId] || new Date(m.timestamp) > lastRead[participantId])
        ).length;

        return (
          <div
            key={participantId}
            onClick={() => onSelect(participantId)}
            style={{ cursor: 'pointer', padding: '0.5rem', marginBottom: '0.5rem', border: '1px solid #ddd' }}
          >
            <strong>{participantId}</strong>
            <p style={{ margin: 0 }}>{msg.content}</p>
            <small>{new Date(msg.timestamp).toLocaleTimeString()}</small>
            {unreadCount > 0 && (
              <div style={{ background: 'red', color: 'white', borderRadius: '12px', padding: '0 6px', display: 'inline-block', marginLeft: '8px' }}>
                {unreadCount}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
