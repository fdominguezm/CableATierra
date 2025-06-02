package ar.edu.itba.pf.api.sse.service;

import ar.edu.itba.pf.api.sse.models.SseMessage;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;

@Component
public class SsePushService {

    private final Map<Long, SseEmitter> emitters = new ConcurrentHashMap<>();

    public SseEmitter subscribe(Long userId) {
        SseEmitter emitter = new SseEmitter(Long.MAX_VALUE);

        emitter.onCompletion(() -> removeEmitter(userId));
        emitter.onTimeout(() -> {
            removeEmitter(userId);
        });
        emitter.onError(e -> {
            removeEmitter(userId);
        });

        try {
            emitter.send(SseEmitter.event()
                    .name("new-connection")
                    .data(""));
            emitters.put(userId, emitter);
            return emitter;
        } catch (IOException e) {
            return null;
        }

    }

    private void removeEmitter(Long userId) {
        emitters.remove(userId);
    }

    public void sendMessage(SseMessage message) {
        // Sender
        SseEmitter emitter = emitters.get(message.getSenderId());
        if (emitter != null) {
            try {
                emitter.send(SseEmitter.event()
                        .name("new-message")
                        .data(message));
            } catch (IOException e) {
                removeEmitter(message.getSenderId());
            }
        }
        // Receiver
        emitter = emitters.get(message.getReceiverId());
        if (emitter != null) {
            try {
                emitter.send(SseEmitter.event()
                        .name("new-message")
                        .data(message));
            } catch (IOException e) {
                removeEmitter(message.getReceiverId());
            }
        }
    }
}

