package ar.edu.itba.pf.api.sse.controller;

import ar.edu.itba.pf.api.sse.service.SseMessageService;
import ar.edu.itba.pf.api.sse.models.SseMessageDTO;
import ar.edu.itba.pf.api.sse.service.SsePushService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController
@RequestMapping("/api/sse")
@RequiredArgsConstructor
public class SseController {

    private final SsePushService pushService;
    private final SseMessageService messageService;


    @GetMapping("/subscribe")
    public SseEmitter subscribe(@RequestParam String userId) {
        return pushService.subscribe(userId);
    }

    @PostMapping("/send")
    public ResponseEntity<Void> send(@RequestBody SseMessageDTO dto) {
        messageService.sendMessage(dto);
        return ResponseEntity.ok().build();
    }
}

