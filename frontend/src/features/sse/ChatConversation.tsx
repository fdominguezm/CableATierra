import React, { useEffect, useRef, useState } from 'react';
import { Box, IconButton, InputAdornment, List, ListItem, ListItemText, TextField, useTheme } from '@mui/material';
import { SseMessage } from 'src/models/Message';
import SendMessageForm from 'src/features/sse/SendMessageForm';
import { Send } from '@mui/icons-material';
import { useMessageService } from 'src/services/useMessageService';

interface Props {
  userId: number;
  participantId: number;
  messages: SseMessage[];
}

const ChatConversation: React.FC<Props> = ({ userId, participantId, messages }) => {

  const theme = useTheme();

  const sortedMessages = [...messages].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );

  const [value, setValue] = useState('');

  const messageService = useMessageService()

  const sendMessage = async () => {
    // if (!senderId || !receiverId || !content) return;
    try {
      messageService.sendMessage({
        senderId: Number(userId),
        receiverId: Number(participantId),
        content: value
      })
      setValue("");
    } catch (error) {
      console.error("Failed to send message", error);
    }
  };

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);


  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          flex: 1,
          padding: 8,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column"
        }}
      >
        {sortedMessages.map((msg) => (
          <ListItem
            key={msg.id}
            sx={{
              justifyContent: msg.senderId === userId ? 'flex-end' : 'flex-start',
            }}
          >
            <ListItemText
              primary={msg.content}
              secondary={new Date(msg.timestamp).toLocaleTimeString()}
              sx={{
                bgcolor: msg.senderId === userId ? '#e3f2fd' : '#fce4ec',
                px: 2,
                py: 1,
                borderRadius: 2,
                maxWidth: '60%',
              }}
            />
          </ListItem>
        ))}
        <div ref={bottomRef} />
      </div>
      <div style={{ display: "flex", alignItems: "center", padding: "8px", borderTop: `1px solid ${theme.palette.divider}` }}>
        <TextField
          fullWidth
          placeholder={"Send..."}//t('post.view.comments.comment')}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}// && commentMutation.mutate(value)}
          style={{ backgroundColor: "#f5f5f5", borderRadius: 20 }}
          slotProps={{
            input: {
              endAdornment:
                <InputAdornment position="end">
                  <IconButton
                    color="primary"
                    onClick={() => sendMessage()}//commentMutation.mutate(value)}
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
};

export default ChatConversation;
