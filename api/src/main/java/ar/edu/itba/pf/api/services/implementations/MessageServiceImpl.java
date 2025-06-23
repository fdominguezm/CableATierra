package ar.edu.itba.pf.api.services.implementations;


import ar.edu.itba.pf.api.dtos.MessageDTO;
import ar.edu.itba.pf.api.dtos.UserDTO;
import ar.edu.itba.pf.api.models.Chat;
import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.repositories.interfaces.MessageRepository;
import ar.edu.itba.pf.api.services.interfaces.MessagePushService;
import ar.edu.itba.pf.api.services.interfaces.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class MessageServiceImpl implements MessageService {

    private final MessageRepository messageRepository;
    private final MessagePushService messagePushService;

    @Override
    public void sendMessage(User sender, User receiver, String content) {
        Message message = new Message();
        message.setSender(sender);
        message.setReceiver(receiver);
        message.setContent(content);
        message.setTimestamp(LocalDateTime.now());

        message = messageRepository.save(message);

        messagePushService.sendMessage(message);
    }

    @Override
    public PagedContent<Chat> getChats(User user, int page, int pageSize) {
        PagedContent<Message> messages = messageRepository.getChats(user, page, pageSize);

        List<Chat> chats = messages.getContent().stream().map(m ->
                new Chat(m.getSender().getId().equals(user.getId()) ? UserDTO.fromUser(m.getReceiver()) : UserDTO.fromUser(m.getSender()), MessageDTO.from(m))
        ).toList();

        return new PagedContent<>(chats, messages.getCurrentPage(), messages.getPageSize(), messages.getTotalCount());
    }

    @Override
    public List<Message> getMessages(User user, User participant, int pageSize) {
        return messageRepository.getMessages(user, participant, pageSize);
    }

    @Override
    public List<Message> getMessages(User user, User participant, Message lastMessage, int pageSize) {
        return messageRepository.getMessages(user, participant, lastMessage, pageSize);
    }

    @Override
    public Optional<Message> getMessageById(long id) {
        return messageRepository.getMessageById(id);
    }
}

