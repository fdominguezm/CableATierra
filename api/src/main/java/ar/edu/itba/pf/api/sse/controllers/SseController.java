package ar.edu.itba.pf.api.sse.controllers;

import ar.edu.itba.pf.api.forms.PageForm;
import ar.edu.itba.pf.api.sse.models.SseMessageForm;
import ar.edu.itba.pf.api.sse.service.SseMessageService;
import ar.edu.itba.pf.api.sse.service.SsePushService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController
@RequestMapping("/api/sse")
@RequiredArgsConstructor
public class SseController {
//
//    private final SsePushService pushService;
//    private final SseMessageService messageService;
//
//
//    @GetMapping("/subscribe")
//    public SseEmitter subscribe(@RequestParam Long userId) {
//        return pushService.subscribe(userId);
//    }
//
//    @PostMapping("/send")
//    public ResponseEntity<Void> send(@Valid @RequestBody SseMessageForm form) {
//        messageService.sendMessage(form.getSenderId(), form.getReceiverId(), form.getMessage());
//        return ResponseEntity.ok().build();
//    }
//
//    @GetMapping("/chats/{userId}")
//    public ResponseEntity<?> getLastChats(@PathVariable Long userId,
//                                          @Valid @ModelAttribute PageForm pageForm) {
//        return ResponseEntity.ok(messageService.getLastChats(userId, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault()));
//    }
//
//    @GetMapping("/messages")
//    public ResponseEntity<?> getMessages(@RequestParam Long senderId,
//                                         @RequestParam Long receiverId,
//                                         @Valid @ModelAttribute PageForm pageForm) {
//        return ResponseEntity.ok(messageService.getMessages(senderId, receiverId, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault()));
//    }
}

