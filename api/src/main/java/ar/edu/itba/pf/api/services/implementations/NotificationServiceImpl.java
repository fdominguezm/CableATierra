package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.exceptions.ForbiddenException;
import ar.edu.itba.pf.api.exceptions.specifics.NotificationNotFoundException;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.Payment;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.notifications.Notification;
import ar.edu.itba.pf.api.models.notifications.NotificationType;
import ar.edu.itba.pf.api.models.notifications.types.*;
import ar.edu.itba.pf.api.services.interfaces.NotificationService;
import ar.edu.itba.pf.api.repositories.interfaces.NotificationRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@Transactional
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final NotificationPushService notificationPushService;
    private final NotificationRepository notificationRepository;

    public void projectMemberInvitation(Long userId, Long projectId) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setType(NotificationType.project);
        notification.setRead(false);
        notification.setContent(new ProjectNotification(projectId, ProjectNotificationType.memberInvitation).toString());

        notification = notificationRepository.save(notification);

        notificationPushService.sendMessage(notification);
    }

    public void userFollowing(Long userId, Long followerId) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setType(NotificationType.user);
        notification.setRead(false);
        notification.setContent(new UserNotification(followerId, UserNotificationType.follow).toString());

        notification = notificationRepository.save(notification);

        notificationPushService.sendMessage(notification);
    }

    @Override
    public PagedContent<Notification> getUnreadNotifications(User user, int page, int pageSize) {
        return notificationRepository.getUnreadNotifications(user, page, pageSize);
    }

    @Override
    public void readNotification(User user, Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId).orElseThrow(() -> new NotificationNotFoundException(notificationId.toString()));
        if (!notification.getUserId().equals(user.getId())) {
            throw new ForbiddenException(notificationId.toString());
        }
        notification.setRead(true);
        notificationRepository.save(notification);
    }

    @Override
    public void paymentDueNotification(Payment p) {
        Notification notification = new Notification();
        notification.setUserId(p.getUser().getId());
        notification.setType(NotificationType.project);
        notification.setRead(false);
        notification.setContent(new ProjectNotification(p.getProject().getId(), ProjectNotificationType.paymentDue).toString());

        notification = notificationRepository.save(notification);

        notificationPushService.sendMessage(notification);
    }

    @Override
    public void userConfirmedPayment(Long creatorId, User user, Project project, Long amount) {
        Notification notification = new Notification();
        notification.setUserId(creatorId);
        notification.setType(NotificationType.projectPayment);
        notification.setRead(false);
        notification.setContent(new ProjectPaymentNotification(project.getId(),project.getTitle(), ProjectPaymentNotificationType.paymentConfirmationDue, amount, user.getId(), user.getName()).toString());

        notification = notificationRepository.save(notification);

        notificationPushService.sendMessage(notification);
    }

    @Override
    public void ownerRejectedPayment(User user, Project project, Long amount) {
        Notification notification = new Notification();
        notification.setUserId(user.getId());
        notification.setType(NotificationType.projectPayment);
        notification.setRead(false);
        notification.setContent(new ProjectPaymentNotification(project.getId(), project.getTitle(), ProjectPaymentNotificationType.paymentRejected, amount, user.getId(), user.getName()).toString());

        notification = notificationRepository.save(notification);

        notificationPushService.sendMessage(notification);
    }

    @Override
    public void ownerConfirmedPayment(User user, Project project, Long amount) {
        Notification notification = new Notification();
        notification.setUserId(user.getId());
        notification.setType(NotificationType.projectPayment);
        notification.setRead(false);
        notification.setContent(new ProjectPaymentNotification(project.getId(), project.getTitle(), ProjectPaymentNotificationType.paymentConfirmed, amount, user.getId(), user.getName()).toString());

        notification = notificationRepository.save(notification);

        notificationPushService.sendMessage(notification);
    }
}
