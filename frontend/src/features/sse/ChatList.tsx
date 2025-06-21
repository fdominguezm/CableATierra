import React from 'react';
import { ListItemText, ListItemButton } from '@mui/material';
import ChatSummary from 'src/models/Chat';

interface Props {
  chatList: ChatSummary[];
  activeChat: number | null;
  onSelectChat: (participantId: number) => void;
}

const ChatList: React.FC<Props> = ({ chatList, activeChat, onSelectChat }) => {
  return (
    // <List sx={{ width: 300, borderRight: '1px solid #ccc' }}>
    <>
      {chatList.map((chat, idx) => (
        <ListItemButton
          key={idx}
          selected={activeChat === chat.participantId}
          onClick={() => onSelectChat(chat.participantId)}
        >
          <ListItemText
            primary={chat.participantId}
            secondary={`${chat.message.content}`}
          />
          {/* {unreadCount > 0 && (
            <Badge color="primary" badgeContent={unreadCount} />
            )} */}
        </ListItemButton>
      ))}
    </>
    // </List>
  );
};

export default ChatList;
