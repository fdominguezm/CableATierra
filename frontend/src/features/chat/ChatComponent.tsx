import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { Chat, Close, ArrowBack, Send } from "@mui/icons-material";
import { Card, CardContent, CardHeader, IconButton, Button, TextField, List, ListItem, ListItemText, ListItemButton, Avatar, Divider, InputAdornment, MenuItem, Menu, Pagination, Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import LoadingComponent from "../../components/LoadingComponent";
import ErrorComponent from "../../components/ErrorComponent";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useMessageService } from "../../services/useMessageService";
import { useTheme } from "@mui/material/styles";
import { useAuth } from "../../contexts/AuthContext";
import { MessageForm } from "../../services/useMessageService"; // Ajusta la ruta según sea necesario
import { useUserService } from "../../services/useUserService";
import User from "../../models/User";
import CatButton from "src/components/design/CatButton";
import ChatMessage from "./ChatMessage";
import ChatWithUser from "./ChatWithUser";
import UsersModal from "../profile/UsersModal";
import CatUser from "src/components/design/CatUser";


const ChatComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeChat, setActiveChat] = useState<number | null>(null);
  const { t } = useTranslation();
  const messageService = useMessageService();
  const { user } = useAuth();
  const theme = useTheme();

  const [chats, setChats] = useState<any[]>([]);
  const [chatPage, setChatPage] = useState(1);
  const [chatsTotalPages, setChatsTotalPages] = useState(1);



  const [showNewChatMenu, setShowNewChatMenu] = useState(false);

  const userService = useUserService();

  const [friendsPage, setFriendsPage] = useState(1);
  const [friends, setFriends] = useState<User[]>([]);
  const [friendsTotalPages, setFriendsTotalPages] = useState(1);




  const { data: chatsUsersData, isLoading: isUserLoading, isError: isUserError, } = useQuery({
    queryFn: () => messageService.getUsersThatChatted(chatPage),
    queryKey: ["chats", chatPage],
  });

  useEffect(() => {

    if (!chatsUsersData?.content) return;

    setChats((prev) => {
      if (chatPage === 1) {
        return chatsUsersData.content;
      } else {
        return [...prev, ...chatsUsersData.content];
      }
    });

    setChatsTotalPages(chatsUsersData.totalPages);

  }, [chatsUsersData]);


  const {
    data: friendsData,
    isLoading: isFriendsLoading,
    isError: isFriendsError,
  } = useQuery({
    queryKey: ['userFriends', user?.id, friendsPage],
    queryFn: () => {
      if (!user?.id) return Promise.resolve(null);
      return userService.getFriends(user.id, friendsPage);
    },
    enabled: !!user?.id, // only fetch when user.id exists
  });

  useEffect(() => {
    if (friendsData) {
      setFriends(friendsData.content);
      setFriendsTotalPages(friendsData.totalPages);
    }
  }, [friendsData]);



  if (isUserLoading || isFriendsLoading) {
    return <LoadingComponent message={t("loading")} />;
  }

  if (isUserError || isFriendsError) {
    return <ErrorComponent message={t("error.message")} goBackTo={"/"} />;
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
                      setShowNewChatMenu(true);
                    }}
                  >
                    {t("chats.new-message")}
                  </Button>
                  <UsersModal
                    open={showNewChatMenu}
                    onClose={() => setShowNewChatMenu(false)}
                    onClickUser={(userId:number) => setActiveChat(userId)}
                    title={t("contacts.title")}
                    user={user!}
                    users={friends}
                    userFunction={userService.getFriends}
                    searchFunction={userService.searchFriends}
                    text="Friends"
                    
                  />
                </div>}


                {chats.length ? (
                  <>
                    <List>
                      {chats.map((chat, index) => (
                        <div key={chat.id}>
                          <ListItem disablePadding>
                            <ListItemButton onClick={() => {
                              setActiveChat(chat.id);
                            }
                            }>
                              <CatUser src={chat.profilePicture} name={chat.name}/>
                            </ListItemButton>
                          </ListItem>
                          {index < chats.length - 1 && <Divider />}
                        </div>
                      ))}
                    </List>
                    {chatPage < (chatsTotalPages ?? 1) &&
                      <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                        <CatButton
                          onClick={() => setChatPage(chatPage + 1)}
                        >
                          {t("project.view.load")}
                        </CatButton>
                      </Box>
                    }
                  </>
                ) : (
                  <p style={{ textAlign: "center", color: "gray", padding: 16 }}>{t("chats.no-chats")}</p>
                )}</>
            ):(
              <ChatWithUser 
                chatterId={activeChat}
              />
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
