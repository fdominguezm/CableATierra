package ar.edu.itba.pf.api.notifications.models.types;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class ProjectNotification {
    Long projectId;
    ProjectNotificationType type;

    @Override
    public String toString() {
        return "{" +
                "\"projectId\":" + projectId +
                ", \"type\":\"" + type +
                "\"}";
    }
}
