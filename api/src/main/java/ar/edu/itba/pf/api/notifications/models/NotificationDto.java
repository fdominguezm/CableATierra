package ar.edu.itba.pf.api.notifications.models;

public record NotificationDto(Long id, String content, NotificationType type, Boolean read) {
    public static NotificationDto from(Notification notification) {
        return new NotificationDto(
                notification.getId(),
                notification.getContent(),
                notification.getType(),
                notification.getRead());
    }
}
