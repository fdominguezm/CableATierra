import { useEffect, useState } from "react";
import { Chat, Close, ArrowBack } from "@mui/icons-material";
import { Card, CardContent, CardHeader, IconButton, Button, List, ListItem, ListItemButton, Divider, Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import LoadingComponent from "../../components/LoadingComponent";
import ErrorComponent from "../../components/ErrorComponent";
import { useQuery } from "@tanstack/react-query";
import { useMessageService } from "../../services/useMessageService";
import { useTheme } from "@mui/material/styles";
import { useAuth } from "../../contexts/AuthContext";
import { useUserService } from "../../services/useUserService";
import CatButton from "src/components/design/CatButton";
import UsersModal from "../profile/UsersModal";
import ChatSummary from "src/models/Chat";
import ChatSummaryComponent from "src/features/chat/ChatSummaryComponent";
import { Message } from "src/models/Message";
import ChatWithUser from "src/features/chat/ChatWithUser";
import { useApi } from "src/services/useApi";


const ChatComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useTheme();
  const { t } = useTranslation();
  const userService = useUserService();
  const { user } = useAuth();
  const messageService = useMessageService();
  const api = useApi();


  const [chatList, setChatList] = useState<ChatSummary[]>([]);
  const [chatPage, setChatPage] = useState(1);
  const [messagesByUser, setMessagesByUser] = useState<Record<number, Message[]>>({});
  const [lastPageByUser, setLastPageByUser] = useState<Record<number, boolean>>({});
  const [activeChat, setActiveChat] = useState<number | null>(null);
  const [showNewChatMenu, setShowNewChatMenu] = useState(false);


  const { data, isLoading, isError } = useQuery({
    queryFn: async () => {
      const response = await messageService.getChats(chatPage);
      if (response.content.length != 0) {
        const aux = response.content.filter(element => !chatList.some((chat) => element.participant.id === chat.participant.id))
        setChatList(chatList.concat(aux))
      }
      return response.totalPages;
    },
    queryKey: ["chats", chatPage],
  })

  const {
    data: activeUser
  } = useQuery({
    queryFn: async () => await userService.getUserById(activeChat!),
    queryKey: ['user', activeChat],
    enabled: activeChat != null,
  });

  const loadMessages = async (participantId: number, lastMessage?: number) => {
    const msgs = await messageService.getMessages(participantId, lastMessage);

    setMessagesByUser((prev) => {
      const existingMessages = prev[participantId] ?? [];
      const existingIds = new Set(existingMessages.map((msg) => msg.id));

      const newMessages = msgs.filter((msg) => !existingIds.has(msg.id));

      return {
        ...prev,
        [participantId]: [...newMessages, ...existingMessages],
      };
    });

    if (msgs.length === 0) {
      setLastPageByUser((prev) => ({
        ...prev,
        [participantId]: true,
      }));
    }
  };


  const handleSelectChat = (participantId: number) => {
    setActiveChat(participantId);
    if (!messagesByUser[participantId]) {
      loadMessages(participantId);
    }
  };

  useEffect(() => {

    const es = new EventSource(`${api.defaults.baseURL}/messages/subscribe`, {
      withCredentials: true,
    });

    es.onopen = () => console.log('>>> Connection opened!');
    es.onerror = (e) => {
      console.log('ERROR!', e);
      es.close();
    };

    es.addEventListener("new-message", (event: MessageEvent) => {
      const message = JSON.parse(event.data) as Message;
      const otherUserId = message.senderId === user?.id ? message.receiverId : message.senderId;

      setMessagesByUser(prev => {
        const existing = prev[otherUserId] || [];
        return {
          ...prev,
          [otherUserId]: [...existing, message],
        };
      });

      setChatList(prev => {
        const existingChat = prev.find(c => c.participant.id === otherUserId);

        if (existingChat) {
          // Update latest message and move to top
          const updated = prev
            .map(c => c.participant.id === otherUserId ? { ...c, message: message } : c)
            .sort((a, b) => new Date(b.message.timestamp).getTime() - new Date(a.message.timestamp).getTime());
          return updated;
        }

        // No return here; we handle the async call below
        return prev;
      });

      // Fetch participant info if it's a new chat
      userService.getUserById(otherUserId).then(participant => {
        setChatList(prev => {
          const alreadyExists = prev.some(c => c.participant.id === otherUserId);
          if (alreadyExists) return prev;

          return [
            { participant, message },
            ...prev,
          ];
        });
      }).catch(err => {
        console.error("Failed to fetch user for new message", err);
      });
    });

    return () => es.close();
  }, [user])



  return (
    <div style={{ position: "fixed", bottom: 16, right: 16, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
      {isOpen ?
        <Card style={{ width: 320, height: 400, display: "flex", flexDirection: "column", boxShadow: "0px 4px 10px rgba(0,0,0,0.2)", borderRadius: 10 }}>
          <CardHeader
            action={<IconButton onClick={() => setIsOpen(false)}><Close /></IconButton>}
            style={{ borderBottom: `1px solid ${theme.palette.primary.main}` }}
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
                    activeUser?.name
                  }
                </div>
              )
            }

          />
          <CardContent
            style={{ flex: 1, overflowY: "auto", padding: 0 }}
          >
            {activeChat === null ?
              <>
                <div style={{ padding: "8px", borderBottom: `1px solid ${theme.palette.divider}` }}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    startIcon={<Chat />}
                    onClick={() => {
                      setShowNewChatMenu(true);
                    }}
                  >
                    {t("chats.new-message")}
                  </Button>
                  <UsersModal
                    open={showNewChatMenu}
                    onClose={() => setShowNewChatMenu(false)}
                    onClickUser={(userId: number) => handleSelectChat(userId)}
                    title={t("contacts.title")}
                    user={user!}
                    users={[]}
                    userFunction={userService.getFriends}
                    searchFunction={userService.searchFriends}
                    text="Friends"
                  />
                </div>
                <List>

                  {chatList.map((value) => (
                    <div key={value.participant.id}>
                      <ListItem disablePadding>
                        <ListItemButton onClick={() => {
                          handleSelectChat(value.participant.id);
                        }
                        }>
                          <ChatSummaryComponent chat={value} />
                        </ListItemButton>
                      </ListItem>
                      <Divider />
                    </div>
                  ))}
                </List>
                {!isLoading && !isError && chatPage < (data ?? 1) &&
                  <Box
                    width="100%"
                    display='flex'
                    justifyContent='center'
                  >
                    <CatButton
                      onClick={() => setChatPage(chatPage + 1)}
                    >
                      {t('post.view.comments.load')}
                    </CatButton>
                  </Box>
                }
                {isLoading && <LoadingComponent message={t("loading")} />}
                {isError && <ErrorComponent />}
              </> :
              <>
                {!!user &&
                  <ChatWithUser
                    userId={user?.id}
                    participantId={activeChat}
                    messages={messagesByUser[activeChat] || []}
                    lastPage={lastPageByUser[activeChat]}
                    loadMore={loadMessages}
                  />
                }
              </>
            }
          </CardContent>
        </Card> :
        <Button
          variant="contained"
          color="primary"
          style={{ borderRadius: "50%", minWidth: 56, minHeight: 56 }}
          onClick={() => setIsOpen(true)}
        >
          <Chat />
        </Button>
      }
    </div>
  );
};

export default ChatComponent;
