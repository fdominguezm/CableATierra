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
} from 'src/features/notifications/models/Notification';
import { parseNotificationFromString } from 'src/features/notifications/models/NotificationParser';
import { useNavigate } from 'react-router-dom';

export default function NotificationView() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const api = useApi();
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const es = new EventSource(`${api.defaults.baseURL}/notifications/subscribe`, {
            withCredentials: true,
        });

        es.onopen = () => console.log('>>> Connection opened!');
        es.onerror = (e) => {
            console.log('ERROR!', e);
            es.close();
        };

        es.addEventListener('new-notification', (event: MessageEvent) => {
            const not = parseNotificationFromString(event.data);
            setNotifications((prev) => [not, ...prev]);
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
        setNotifications((prev) =>
            prev.map((n) =>
                n.id === id ? { ...n, read: !n.read } : n
            )
        );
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
                        onClick={() =>
                            msg.type === NotificationType.user
                                ? navigate('/profile/1')
                                : navigate('/project/1')
                        }
                    >
                        <Box width="100%" pr={1}>
                            {msg.type === NotificationType.user
                                ? 'User followed you'
                                : 'Project Invitation'}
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
