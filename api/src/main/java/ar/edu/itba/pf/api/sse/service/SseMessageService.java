package ar.edu.itba.pf.api.sse.service;

import ar.edu.itba.pf.api.sse.models.SseMessage;
import ar.edu.itba.pf.api.sse.models.SseMessageDTO;
//import ar.edu.itba.pf.api.sse.repository.SseMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SseMessageService {

//    private final SseMessageRepository messageRepository;
    private final SsePushService ssePushService;


    public void sendMessage(SseMessageDTO dto) {
        SseMessage message = new SseMessage();
        message.setSenderId(dto.senderId());
        message.setReceiverId(dto.receiverId());
        message.setContent(dto.content());
        message.setTimestamp(LocalDateTime.now());

//        messageRepository.save(message);

        // Notify receiver via SSE
        ssePushService.sendMessage(message);
    }
}

