package ar.edu.itba.pf.api.models.notifications;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "notifications")
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "user_id", nullable = false)
    private Long userId;
    @Column
    private String content;
    @Enumerated(EnumType.STRING)
    private NotificationType type;
    @Column
    private Boolean read;
}
