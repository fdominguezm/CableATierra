package ar.edu.itba.pf.api.models.notifications.types;

import ar.edu.itba.pf.api.models.User;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class ProjectPaymentNotification {
    Long projectId;
    String projectName;
    ProjectPaymentNotificationType type;
    Long amount;
    Long userId;
    String userName;

    @Override
    public String toString() {
        return "{" +
                "\"projectId\":" + projectId +
                ", \"projectName\":\"" + projectName + "\"" +
                ", \"type\":\"" + type + "\"" +
                ", \"amount\":" + amount +
                ", \"userId\":" + userId +
                ", \"userName\":\"" + userName + "\"" +
                "}";
    }

}
