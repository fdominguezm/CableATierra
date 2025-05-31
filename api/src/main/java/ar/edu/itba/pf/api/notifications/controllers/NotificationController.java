package ar.edu.itba.pf.api.notifications.controllers;

import ar.edu.itba.pf.api.forms.PageForm;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.notifications.models.Notification;
import ar.edu.itba.pf.api.notifications.models.NotificationDto;
import ar.edu.itba.pf.api.notifications.services.NotificationPushService;
import ar.edu.itba.pf.api.notifications.services.NotificationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.List;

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
    public ResponseEntity<PagedContent<NotificationDto>> getNotifications(@Valid @ModelAttribute PageForm pageForm) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        PagedContent<Notification> notifications = notificationService.getUnreadNotifications(user, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<NotificationDto> notificationDTOs = notifications.getContent().stream().map(NotificationDto::from).toList();
        PagedContent<NotificationDto> toReturn = new PagedContent<>(notificationDTOs, notifications.getCurrentPage(), notifications.getPageSize(), notifications.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @PostMapping("")
    public ResponseEntity<?> n1 () {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        notificationService.projectMemberInvitation(user.getId(), 1L);
        notificationService.userFollowing(user.getId(), 1L);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/read/{notificationId}")
    public ResponseEntity<?> readNotification(@PathVariable Long notificationId) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        notificationService.readNotification(user, notificationId);
        return ResponseEntity.ok().build();
    }

}
