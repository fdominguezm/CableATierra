package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.Payment;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.notifications.Notification;

public interface NotificationService {

    void projectMemberInvitation(Long userId, Long projectId);
    void userFollowing(Long userId, Long followerId);
    PagedContent<Notification> getUnreadNotifications(User user, int page, int pageSize);
    void readNotification(User user, Long notificationId);

    void paymentDueNotification(Payment p);

    void userConfirmedPayment(Long creatorId, User user, Project project, Long amount);

    void ownerRejectedPayment(User user, Project project, Long amount);

    void ownerConfirmedPayment(User user, Project project, Long amount);
}
