import React from 'react';
import { Box, Typography, List, ListItem, ListItemText } from '@mui/material';
import { SseMessage } from 'src/models/Message';

interface Props {
  userId: number;
  participantId: number;
  messages: SseMessage[];
}

const ChatConversation: React.FC<Props> = ({ userId, participantId, messages }) => {
  return (
    <Box p={2} height="100%" overflow="auto">
      <Typography variant="h6">Chat with {participantId}</Typography>
      <List>
        {messages.map((msg) => (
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
      </List>
    </Box>
  );
};

export default ChatConversation;
