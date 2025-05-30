package ar.edu.itba.pf.api.notifications.models.types;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class UserNotification {
    Long userId;
    UserNotificationType type;

    @Override
    public String toString() {
        return "{" +
                "\"userId\":" + userId +
                ", \"type\":\"" + type +
                "\"}";
    }
}
