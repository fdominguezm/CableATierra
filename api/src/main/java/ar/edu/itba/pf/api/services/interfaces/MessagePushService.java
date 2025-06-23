package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.Message;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

public interface MessagePushService {
    SseEmitter subscribe(Long userId);
    void removeEmitter(Long userId);
    void sendMessage(Message message);
}
