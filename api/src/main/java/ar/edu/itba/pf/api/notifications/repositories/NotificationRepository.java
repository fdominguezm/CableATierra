package ar.edu.itba.pf.api.notifications.repositories;

import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.notifications.models.Notification;

import java.util.Optional;

public interface NotificationRepository {
    Optional<Notification> findById(Long id);
    Notification save(Notification notification);
    PagedContent<Notification> getUnreadNotifications(User user, int page, int pageSize);
}
