package ar.edu.itba.pf.api.sse.service;

import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.sse.models.SseChat;
import ar.edu.itba.pf.api.sse.models.SseMessage;
import ar.edu.itba.pf.api.sse.repository.SseMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class SseMessageService {

    private final SseMessageRepository messageRepository;
    private final SsePushService ssePushService;

    public void sendMessage(Long senderId, Long receiverId, String content) {
        SseMessage message = new SseMessage();
        message.setSenderId(senderId);
        message.setReceiverId(receiverId);
        message.setContent(content);

        message = messageRepository.save(message);

        // Notify receiver via SSE
        ssePushService.sendMessage(message);
    }

    public PagedContent<SseMessage> getMessages(Long senderId, Long receiverId, int page, int pageSize) {
        return messageRepository.getMessages(senderId, receiverId, page, pageSize);
    }

    public PagedContent<SseChat> getLastChats(Long userId, int page, int pageSize) {
        PagedContent<SseMessage> messages = messageRepository.getLastChats(userId, page, pageSize);
        List<SseChat> chats = messages.getContent().stream().map(m ->
            new SseChat(m.getSenderId().equals(userId) ? m.getReceiverId() : m.getSenderId(), m)
        ).toList();
        return new PagedContent<>(chats, messages.getCurrentPage(), messages.getPageSize(), messages.getTotalCount());
    }
}

