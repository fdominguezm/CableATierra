package ar.edu.itba.pf.api.notifications.models;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class Notification {
    private Long id;
    private String content;
    private NotificationType type;
    private Boolean read;
}
