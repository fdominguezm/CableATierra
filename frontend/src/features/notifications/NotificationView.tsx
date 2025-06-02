import {
    Badge,
    Box,
    Checkbox,
    IconButton,
    Menu,
    MenuItem,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useAuth } from 'src/contexts/AuthContext';
import { useApi } from 'src/services/useApi';
import NotificationsIcon from '@mui/icons-material/Notifications';
import {
    Notification,
    NotificationType,
    ProjectNotificationType,
    UserNotificationType,
} from 'src/models/notifications/Notification';
import { parseNotification, parseNotificationFromString } from 'src/models/notifications/NotificationParser';
import { useNavigate } from 'react-router-dom';
import PagedContent from 'src/models/PagedContent';
import { useMutation } from '@tanstack/react-query';

export default function NotificationView() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const api = useApi();
    const { user } = useAuth();
    const navigate = useNavigate();

    const readMutation = useMutation({
        mutationFn: async (id: number) => api.post("/notifications/read/" + id),
    })

    useEffect(() => {
        api.get<PagedContent<Notification>>("/notifications")
            .then(res => {
                const parsed = res.data.content.map(parseNotification);
                setNotifications(parsed);
            })
            .catch(err => {
                console.error("Failed to load notifications", err);
            });

        const es = new EventSource(`${api.defaults.baseURL}/notifications/subscribe`, {
            withCredentials: true,
        });

        es.onopen = () => console.log('>>> Connection opened!');
        es.onerror = (e) => {
            console.log('ERROR!', e);
            es.close();
        };

        es.addEventListener('new-notification', (event: MessageEvent) => {
            try {
                const newNotification = parseNotificationFromString(event.data);

                setNotifications(prev => {
                    const exists = prev.some(n => n.id === newNotification.id);
                    return exists ? prev : [newNotification, ...prev];
                });
            } catch (e) {
                console.error('Failed to parse notification', e);
            }
        });

        return () => es.close();
    }, [user]);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const unreadCount = notifications.filter((n) => !n.read).length;

    const toggleRead = (id: number) => {
        readMutation.mutate(id);
        setNotifications((prev) =>
            prev.map((n) =>
                n.id === id ? { ...n, read: !n.read } : n
            )
        );
    };

    const handleNotificationClick = (msg: Notification) => {
        if (msg.type === NotificationType.user) {
            navigate(`/profile/${msg.content.userId}`);
        } else if (msg.type === NotificationType.project) {
            navigate(`/project/${msg.content.projectId}`);
        }
    };

    const getNotificationMessage = (msg: Notification): string => {
        console.log(msg)
        console.log("msg.type:", msg.type);
        console.log("msg.content:", msg.content);
        console.log("msg.content.type:", msg.content?.type);

        if (msg.type === NotificationType.user) {
            if (msg.content.type === UserNotificationType.follow) {
                return `New user followed you`;
            }
            // else if (msg.content.type === UserNotificationType.unfollow) {
            //     return `User ${msg.content.userId} unfollowed you`;
            // }
        } else if (msg.type === NotificationType.project) {
            if (msg.content.type === ProjectNotificationType.memberInvitation) {
                return `You were invited to a project`;
            }
        }
        return 'Unknown notification';
    };



    return (
        <>
            <IconButton color="inherit" onClick={handleMenuOpen}>
                <Badge badgeContent={unreadCount} color="error" invisible={unreadCount === 0}>
                    <NotificationsIcon />
                </Badge>
            </IconButton>
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleMenuClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                sx={{ maxHeight: 500, overflowY: 'auto' }}
            >
                {notifications.length === 0 && (
                    <MenuItem>No notifications</MenuItem>
                )}

                {notifications.map((msg) => (
                    <MenuItem
                        key={msg.id}
                        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                        onClick={() => handleNotificationClick(msg)}
                    >
                        <Box width="100%" pr={1}>
                            {getNotificationMessage(msg)}
                        </Box>
                        <Box
                            onClick={(e) => e.stopPropagation()}
                            display="flex"
                            alignItems="center"
                        >
                            <Checkbox
                                checked={msg.read}
                                onChange={() => toggleRead(msg.id)}
                                color="primary"
                                size="small"
                            />
                        </Box>
                    </MenuItem>
                ))}

            </Menu>
        </>
    );
}
