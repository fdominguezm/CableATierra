import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { Chat, Close, ArrowBack, Send } from "@mui/icons-material";
import { Card, CardContent, CardHeader, IconButton, Button, TextField, List, ListItem, ListItemText, ListItemButton, Avatar, Divider, InputAdornment, MenuItem, Menu } from "@mui/material";
import { useTranslation } from "react-i18next";
import LoadingComponent from "./LoadingComponent";
import ErrorComponent from "./ErrorComponent";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useMessageService } from "../services/useMessageService";
import { useTheme } from "@mui/material/styles";
import { useAuth } from "../contexts/AuthContext";
import { MessageForm } from "../services/useMessageService"; // Ajusta la ruta según sea necesario
import { useUserService } from "../services/useUserService";
import User from "../models/User";

const ChatComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeChat, setActiveChat] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const { t } = useTranslation();
  const messageService = useMessageService();
  const { user } = useAuth();
  const theme = useTheme();
  const queryClient = useQueryClient();
  const [chatPage, setChatPage] = useState(1);
  const [messagesPage, setMessagesPage] = useState(1);
  const [chats, setChats] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const chatRef = useRef<HTMLDivElement | null>(null);
  const [showNewChatMenu, setShowNewChatMenu] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const userService = useUserService();
  const [friendsPage, setFriendsPage] = useState(1);
  const [friends, setFriends] = useState<User[]>([]);
  const [friendsTotalPages, setFriendsTotalPages] = useState(1);




  const { data: chatsUsersData, isLoading: isUserLoading, isError: isUserError, } = useQuery({
    queryFn: () => messageService.getUsersThatChatted(chatPage),
    queryKey: ["chats", chatPage],
  });

  useLayoutEffect(() => {

    if (!chatsUsersData?.content) return;


    setChats((prev) => {
      if (chatPage === 1) {
        return chatsUsersData.content;
      } else {
        return [...prev, ...chatsUsersData.content];
      }
    });

  }, [chatsUsersData]);


  const { data: chatMessages, isLoading: isChatLoading, isError: isChatError, } = useQuery({
    queryFn: () => messageService.getChat(activeChat!, messagesPage),
    queryKey: ["chat", activeChat, messagesPage],
    enabled: !!activeChat,
  });

  useLayoutEffect(() => {
    if (activeChat && chatMessages?.content) {
      setMessages((prev) =>
        messagesPage === 1 ? chatMessages.content : [...prev, ...chatMessages.content]
      );

      if (chatRef.current && messagesPage === 1) {
        setTimeout(() => {
          chatRef.current!.scrollTop = chatRef.current!.scrollHeight;
        }, 0);
      }
    }
  }, [chatMessages]);


  useEffect(() => {
    const fetchFriends = async () => {
      if (!user?.id) return;
      try {
        const data = await userService.getFriends(user.id, friendsPage, 10); // o el pageSize que quieras
        setFriends(data.content);
        setFriendsTotalPages(data.totalPages);
      } catch (error) {
        return <ErrorComponent message={t("chats.error.loading-users")} goBackTo={"/"} />;
      }
    };
    fetchFriends();
  }, [user?.id, friendsPage]);

  

  useEffect(() => {
    if (activeChat && chatRef.current) {
      setTimeout(() => {
        chatRef.current!.scrollTop = chatRef.current!.scrollHeight;
      }, 0);
    }
  }, [activeChat, messages]);


  const mutation = useMutation({
    mutationFn: (newMessage: MessageForm) => messageService.createMessage(newMessage),
    onSuccess: () => {
      if (activeChat) {
        queryClient.invalidateQueries({ queryKey: ["chat", activeChat] });
      }
    },
  });

  const handleSendMessage = () => {
    if (message.trim() === "" || !activeChat || !user?.id) return;

    const newMessage: MessageForm = {
      senderId: user.id,
      receiverId: activeChat,
      content: message,
    };

    const tempMessage = {
      ...newMessage,
      id: Date.now(),
    };

    setMessages((prev) => [...prev, tempMessage]);

    setTimeout(() => {
      if (chatRef.current) {
        chatRef.current.scrollTop = chatRef.current.scrollHeight;
      }
    }, 0);

    mutation.mutate(newMessage, {
      onSuccess: async () => {
        queryClient.invalidateQueries({ queryKey: ["chat", activeChat] });

        const alreadyInChats = chats.some((chat) => chat.id === activeChat);
        if (!alreadyInChats) {
          const userInfo =
            friends.find((u) => u.id === activeChat) || {
              id: activeChat,
              name: "Usuario",
              profilePicture: "",
            };

          setChats((prev) => [
            {
              ...userInfo,
            },
            ...prev,
          ]);
        }
      },
    });

    setMessage("");
  };



  if (isUserLoading) {
    return <LoadingComponent message={t("chats.loading-chats")} />;
  }

  if (isUserError) {
    return <ErrorComponent message={t("chats.error.loading-chats")} goBackTo={"/"} />;
  }

  return (
    <div style={{ position: "fixed", bottom: 16, right: 16, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
      {isOpen && (
        <Card style={{ width: 320, height: 400, display: "flex", flexDirection: "column", boxShadow: "0px 4px 10px rgba(0,0,0,0.2)", borderRadius: 10 }}>
          <CardHeader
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
                    chats.find(c => c.id === activeChat)?.name ||
                    friends.find(u => u.id === activeChat)?.name 
                  }

                </div>
              )
            }
            action={<IconButton onClick={() => setIsOpen(false)}><Close /></IconButton>}
            style={{ borderBottom: `1px solid ${theme.palette.primary.main}` }}
          />
          <CardContent
            style={{ flex: 1, overflowY: "auto", padding: 0 }}
            onScroll={(e) => {
              const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
              const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;

              if (activeChat === null) {
                
                if (isAtBottom && chatsUsersData?.totalPages && chatPage < chatsUsersData.totalPages) {
                  setChatPage((prev) => prev + 1);
                }
              } else {
                
                if (e.currentTarget.scrollTop === 0 && messagesPage < chatMessages?.totalPages!) {
                  setMessagesPage((prev) => prev + 1);
                }
              }
            }}
          >
            {activeChat === null ? (
              <>
                {<div style={{ padding: "8px", borderBottom: `1px solid ${theme.palette.divider}` }}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    startIcon={<Chat />}
                    onClick={(e) => {
                      setAnchorEl(e.currentTarget);
                      setShowNewChatMenu(true);
                    }}
                  >
                    {t("chats.new-message")}
                  </Button>
                  <Menu
                    anchorEl={anchorEl}
                    open={showNewChatMenu}
                    onClose={() => setShowNewChatMenu(false)}
                  >
                    {friends.length === 0 ? (
                      <MenuItem disabled>{t("chats.no-friends")}</MenuItem>
                    ) : (
                      friends.map((user) => (
                        <MenuItem
                          key={user.id}
                          onClick={() => {
                            setActiveChat(user.id);
                            setMessages([]);
                            setMessagesPage(1);
                            setShowNewChatMenu(false);
                            setIsOpen(true);
                          }}
                        >
                          <Avatar style={{ marginRight: 8 }} />
                          {user.name}
                        </MenuItem>
                      ))
                    )}
                    {friends.length > 0 && (
                      <MenuItem divider>
                        <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
                          <Button
                            size="small"
                            disabled={friendsPage <= 1}
                            onClick={() => setFriendsPage((prev) => prev - 1)}
                          >
                            {t("chats.previous")}
                          </Button>
                          <span style={{ alignSelf: "center" }}>
                            {t("chats.page")} {friendsPage} {t("chats.of")} {friendsTotalPages}
                          </span>
                          <Button
                            size="small"
                            disabled={friendsPage >= friendsTotalPages}
                            onClick={() => setFriendsPage((prev) => prev + 1)}
                          >
                            {t("chats.next")}
                          </Button>
                        </div>
                      </MenuItem>
                    )}

                  </Menu>
                </div>}


                {chats.length ? (
                  <List>
                    {chats.map((chat, index) => (
                      <div key={chat.id}>
                        <ListItem disablePadding>
                          <ListItemButton onClick={() => {
                            setActiveChat(chat.id);
                            setMessages([]);
                            setMessagesPage(1);
                          }
                          }>
                            <Avatar alt={chat.profilePicture} style={{ marginRight: 12, width: 40, height: 40 }} />
                            <ListItemText primary={chat.name} />
                          </ListItemButton>
                        </ListItem>
                        {index < chats.length - 1 && <Divider />}
                      </div>
                    ))}
                  </List>
                ) : (
                  <p style={{ textAlign: "center", color: "gray", padding: 16 }}>{t("chats.no-chats")}</p>
                )}</>
            ) : isChatLoading ? (
              <LoadingComponent message={t("chats.loading-messages")} />
            ) : isChatError ? (
              <ErrorComponent message={t("chat.error.loading-messages")} goBackTo={"/"} />
            ) : messages.length ? (
              <div
                ref={chatRef}
                style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                <div

                  style={{ flex: 1, padding: 8, overflowY: "auto", display: "flex", flexDirection: "column" }}
                  onScroll={(e) => {
                    if (e.currentTarget.scrollTop === 0 && messagesPage < chatMessages?.totalPages!) {
                      setMessagesPage((prev) => prev + 1);
                    }
                  }}>
                  {messages.map((msg, index) => {
                    const isMine = msg.senderId === user?.id;
                    return (
                      <div
                        key={index}
                        style={{
                          padding: "10px 14px",
                          marginBottom: 6,
                          borderRadius: 20,
                          maxWidth: "75%",
                          alignSelf: isMine ? "flex-end" : "flex-start",
                          background: isMine ? "#FFA07A" : "#fff",
                          color: isMine ? "#fff" : "#000",
                          boxShadow: isMine ? "none" : "0px 2px 5px rgba(0, 0, 0, 0.2)",
                        }}

                      >
                        {msg.content}

                      </div>
                    );
                  })}
                </div>
                <div style={{ display: "flex", alignItems: "center", padding: "8px", borderTop: `1px solid ${theme.palette.divider}` }}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder={t("chats.send-message")}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    style={{ backgroundColor: "#f5f5f5", borderRadius: 20 }}
                    InputProps={{
                      style: { borderRadius: 20 },
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            color="primary"
                            onClick={handleSendMessage}
                            disabled={!/\S/.test(message)}
                          >
                            <Send />
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                <div style={{ flex: 1, padding: 8, overflowY: "auto", display: "flex", flexDirection: "column" }}>
                  <p style={{ textAlign: "center", color: "gray", padding: 16 }}>No messages yet</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", padding: "8px", borderTop: `1px solid ${theme.palette.divider}` }}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder={t("chats.send-message")}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    style={{ backgroundColor: "#f5f5f5", borderRadius: 20 }}
                    InputProps={{
                      style: { borderRadius: 20 },
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            color="primary"
                            onClick={handleSendMessage}
                            disabled={!/\S/.test(message)}
                          >
                            <Send />
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </div>
              </div>
            )
            }
          </CardContent>
        </Card>
      )
      }
      {
        !isOpen && (
          <Button
            variant="contained"
            color="primary"
            style={{ borderRadius: "50%", minWidth: 56, minHeight: 56 }}
            onClick={() => setIsOpen(true)}
          >
            <Chat />
          </Button>
        )
      }
    </div >
  );
};

export default ChatComponent;
