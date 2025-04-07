import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Link,
  Divider,
  Stack,
  Pagination,
  useTheme
} from '@mui/material';
import ChatComponent from './ChatComponent';
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { useUserService } from '../../services/useUserService';
import LoadingComponent from '../LoadingComponent';
import ErrorComponent from '../ErrorComponent';
import User from '../../models/User';

const sponsors = [
  {
    name: 'Mercado Pago',
    link: 'https://www.mercadopago.com',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mercado_Pago_logo.svg',
    label: 'Crea tu cuenta!'
  },
  {
    name: 'Easy',
    link: 'https://www.easy.com.ar',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/65/Easy_logo.svg',
    label: 'Compra los mejores productos'
  }
];

export default function RightColumn() {
  const theme = useTheme();
  const { user } = useAuth();
  const { t } = useTranslation();
  const userService = useUserService();
  const [friendsPage, setFriendsPage] = useState(1);
  const [friends, setFriends] = useState<User[]>([]);
  const [friendsTotalPages, setFriendsTotalPages] = useState(1);


  const {
    data: friendsData,
    isLoading: isFriendsLoading,
    isError: isFriendsError,
  } = useQuery({
    queryKey: ['friends', user?.id, friendsPage],
    queryFn: () => {
      if (!user?.id) return Promise.resolve(null);
      return userService.getFriends(user.id, friendsPage);
    },
    enabled: !!user?.id,
  });

  useEffect(() => {
    if (friendsData) {
      setFriends(friendsData.content);
      setFriendsTotalPages(friendsData.totalPages);
    }
  }, [friendsData]);


  if (isFriendsLoading) {
    return <LoadingComponent message={t("chats.loading-chats")} />;
  }

  if (isFriendsError) {
    return <ErrorComponent message={t("chats.error.loading-chats")} goBackTo={"/"} />;
  }

  return (
    <>
      <Box sx={{ width: 280, display: 'flex', flexDirection: 'column', gap: 4 }}>

        <Card
          variant="outlined"
          sx={{
            borderRadius: 3,
            borderColor: theme.palette.primary.main,
            boxShadow: theme.shadows[3]
          }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom >
              {t("contacts.title")}
            </Typography>
            <Divider sx={{ mb: 2, borderColor: theme.palette.primary.main }} />
            {friends.length === 0 ? (
              <Typography variant="h6"  >
                {t("chats.no-friends")}
              </Typography>
            ) : (
              <>
                < Stack spacing={1} mb={2}>
                  {friends.map((contact) => (
                    <Box key={contact.name} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar src={`data:image/jpeg;base64,${contact.profilePicture}`} />
                      <Typography variant="body1">{contact.name}</Typography>
                    </Box>
                  ))}
                </Stack>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <Pagination
                    count={friendsTotalPages}
                    page={friendsPage}
                    onChange={(_, value) => setFriendsPage(value)}
                    size="small"
                    color="primary"
                  />
                </Box>
              </>
            )}
          </CardContent>
        </Card>
      </Box >
      <ChatComponent />
    </>
  );
}
