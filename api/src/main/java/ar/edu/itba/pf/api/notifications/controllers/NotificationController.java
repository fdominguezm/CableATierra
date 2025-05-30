package ar.edu.itba.pf.api.notifications.controllers;

import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.notifications.models.Notification;
import ar.edu.itba.pf.api.notifications.services.NotificationPushService;
import ar.edu.itba.pf.api.notifications.services.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationPushService notificationPushService;
    private final NotificationService notificationService;

    @GetMapping("/subscribe")
    public SseEmitter subscribe() {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return notificationPushService.subscribe(user.getId());
    }

    @GetMapping
    public ResponseEntity<PagedContent<Notification>> getNotifications() {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        //TODO: Implement
        throw new RuntimeException();
    }

    @PostMapping("")
    public ResponseEntity<?> n1 () {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        notificationService.projectMemberInvitation(user.getId(), 1L);
        notificationService.userFollowing(user.getId(), 1L);
        return ResponseEntity.ok().build();
    }

}
