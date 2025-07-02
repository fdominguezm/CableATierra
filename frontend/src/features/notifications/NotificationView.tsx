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
    ProjectPaymentNotificationType,
    UserNotificationType,
} from 'src/models/notifications/Notification';
import { parseNotification, parseNotificationFromString } from 'src/models/notifications/NotificationParser';
import { useNavigate } from 'react-router-dom';
import PagedContent from 'src/models/PagedContent';
import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import CatButton from 'src/components/design/CatButton';
import { useProjectService } from 'src/services/useProjectService';

export default function NotificationView() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const api = useApi();
    const { user } = useAuth();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const projectService = useProjectService();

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
        } else if (msg.type === NotificationType.project || msg.type === NotificationType.projectPayment) {
            navigate(`/project/${msg.content.projectId}`);
        }
    };

    const getNotificationMessage = (msg: Notification): string => {
        if (msg.type === NotificationType.user) {
            if (msg.content.type === UserNotificationType.follow) {
                return t('notification.user.follow');
            }
        } else if (msg.type === NotificationType.project) {
            if (msg.content.type === ProjectNotificationType.memberInvitation) {
                return t('notification.project.memberInvitation');
            } else if (msg.content.type === ProjectNotificationType.paymentDue) {
                return t('notification.project.paymentDue');
            }
        } else if (msg.type === NotificationType.projectPayment) {
            if (msg.content.type === ProjectPaymentNotificationType.paymentConfirmationDue) {
                return t('notification.projectPayment.paymentConfirmationDue', { projectname: msg.content.projectName, username: msg.content.userName, amount: msg.content.amount });
            } else if (msg.content.type === ProjectPaymentNotificationType.paymentRejected) {
                return t('notification.projectPayment.paymentRejected', { amount: msg.content.amount, projectname: msg.content.projectName });
            } else if (msg.content.type === ProjectPaymentNotificationType.paymentConfirmed) {
                return t('notification.projectPayment.paymentConfirmed', { amount: msg.content.amount, projectname: msg.content.projectName });
            }
        }
        return t('notification.unknown');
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
                {(notifications.length === 0 || notifications.filter(msg => msg.read).length == notifications.length) && (
                    <MenuItem>{t("notification.no-notifications")}</MenuItem>
                )}

                {notifications.filter(msg => !msg.read).map((msg) => {
                    const isPaymentConfirmationDue =
                        msg.type === NotificationType.projectPayment &&
                        msg.content.type === ProjectPaymentNotificationType.paymentConfirmationDue;

                    return (
                        <MenuItem
                            key={msg.id}
                            sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
                            onClick={() => !isPaymentConfirmationDue && handleNotificationClick(msg)}
                        >
                            <Box width="100%" pr={1}>
                                {getNotificationMessage(msg)}
                            </Box>

                            {isPaymentConfirmationDue ? (
                                <Box mt={1} display="flex" gap={1}>
                                    <CatButton
                                        sx={{ backgroundColor: "green" }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            projectService.ownerConfirmedPayment(msg.content.projectId, msg.content.userId, msg.content.amount);
                                            toggleRead(msg.id);
                                        }}
                                    >
                                        {t("notification.confirm")}
                                    </CatButton>
                                    <CatButton
                                        sx={{ backgroundColor: "red" }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            projectService.ownerRejectedPayment(msg.content.projectId, msg.content.userId, msg.content.amount);
                                            toggleRead(msg.id);
                                        }}
                                    >
                                        {t("notification.reject")}
                                    </CatButton>
                                </Box>
                                    
                            ) :
                                (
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
                                )
                            }


                        </MenuItem>
                    );
                })}

            </Menu>
        </>
    );
}
