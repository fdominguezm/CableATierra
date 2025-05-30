import { Badge, Box, IconButton, Menu, MenuItem } from '@mui/material';
import { useEffect, useState } from 'react';
import { useAuth } from 'src/contexts/AuthContext';
import { useApi } from 'src/services/useApi';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Notification, NotificationType } from 'src/features/notifications/models/Notification';
import { parseNotificationFromString } from 'src/features/notifications/models/NotificationParser';
import { useNavigate } from 'react-router-dom';


export default function NotificationView() {

    const [notifications, setNotifications] = useState<Notification[]>([]);

    const api = useApi();
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const es = new EventSource(`${api.defaults.baseURL}/notifications/subscribe`, {
            withCredentials: true
        });

        es.onopen = () => console.log(">>> Connection opened!");
        es.onerror = (e) => {
            console.log("ERROR!", e);
            es.close();
        };

        es.addEventListener("new-notification", (event: MessageEvent) => {
            const not = parseNotificationFromString(event.data)
            setNotifications(prev => [not, ...prev]);
            console.log(">>>", not);
        });

        return () => es.close();
    }, [user]);

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const unreadCount = notifications.filter(n => !n.read).length;
    // const visibleNotifications = notifications.slice(0, 10);


    return (
        <>
            <IconButton color="inherit" onClick={handleMenuOpen}>
                <Badge badgeContent={unreadCount} color="error">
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
                {notifications.map((msg, idx) => (
                    <MenuItem key={idx}>
                        {msg.type == NotificationType.user ?
                            <Box width='100%' onClick={() => { navigate("/profile/1") }}>
                                User followed you
                            </Box> :
                            <Box width='100%' onClick={() => { navigate("/project/1") }}>
                                Project Invitation
                            </Box>
                        }
                        {msg.id} {msg.type}
                    </MenuItem>
                ))}
                {notifications.length == 0 &&
                    <MenuItem>
                        No notifications
                    </MenuItem>
                }
            </Menu>
        </>
    )
}

{/* {notifications.length > 0 ? (

                    <Box sx={{}}>
                        
                        {notifications.length > 10 && (
                            <>
                                <Divider />
                                <MenuItem onClick={() => {
                                    handleMenuClose();
                                    // Redirect to full notifications page/modal here
                                    console.log("Redirect to all notifications");
                                }}>
                                    <Typography variant="body2" color="primary">
                                        Show all notifications
                                    </Typography>
                                </MenuItem>
                            </>
                        )}
                    </Box>

                ) : (
                    <MenuItem>No notifications</MenuItem>
                )} */}
