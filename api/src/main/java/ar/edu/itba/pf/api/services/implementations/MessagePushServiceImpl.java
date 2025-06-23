package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.dtos.MessageDTO;
import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.services.interfaces.MessagePushService;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
@Transactional
public class MessagePushServiceImpl implements MessagePushService {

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

    public void removeEmitter(Long userId) {
        emitters.remove(userId);
    }

    public void sendMessage(Message message) {
        MessageDTO dto = MessageDTO.from(message);
        // Sender
        SseEmitter emitter = emitters.get(dto.getSenderId());
        if (emitter != null) {
            try {
                emitter.send(SseEmitter.event()
                        .name("new-message")
                        .data(dto));
            } catch (IOException e) {
                removeEmitter(dto.getSenderId());
            }
        }
        // Receiver
        emitter = emitters.get(dto.getReceiverId());
        if (emitter != null) {
            try {
                emitter.send(SseEmitter.event()
                        .name("new-message")
                        .data(dto));
            } catch (IOException e) {
                removeEmitter(dto.getReceiverId());
            }
        }
    }
}
