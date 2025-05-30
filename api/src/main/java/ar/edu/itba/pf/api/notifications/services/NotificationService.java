package ar.edu.itba.pf.api.notifications.services;

import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.notifications.models.Notification;
import ar.edu.itba.pf.api.notifications.models.NotificationType;
import ar.edu.itba.pf.api.notifications.models.types.ProjectNotification;
import ar.edu.itba.pf.api.notifications.models.types.ProjectNotificationType;
import ar.edu.itba.pf.api.notifications.models.types.UserNotification;
import ar.edu.itba.pf.api.notifications.models.types.UserNotificationType;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@Transactional
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationPushService notificationPushService;
    private Long aux = 1L;

    public void projectMemberInvitation(Long userId, Long projectId) {
        Notification notification = new Notification();
        notification.setId(aux++);
        notification.setType(NotificationType.project);
        notification.setRead(false);
        notification.setContent(new ProjectNotification(projectId, ProjectNotificationType.memberInvitation).toString());

        //TODO: Persist Notification

        notificationPushService.sendMessage(userId, notification);
    }

    public void userFollowing(Long userId, Long followerId) {
        Notification notification = new Notification();
        notification.setId(aux++);
        notification.setType(NotificationType.user);
        notification.setRead(false);
        notification.setContent(new UserNotification(followerId, UserNotificationType.follow).toString());
        notificationPushService.sendMessage(userId, notification);
    }
}
