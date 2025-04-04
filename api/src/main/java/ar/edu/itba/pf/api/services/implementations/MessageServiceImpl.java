package ar.edu.itba.pf.api.services.implementations;


import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.repositories.interfaces.MessageRepository;
import ar.edu.itba.pf.api.services.interfaces.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class MessageServiceImpl implements MessageService {

    private final MessageRepository messageRepository;

    @Autowired
    public MessageServiceImpl(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }


    @Override
    public Message createMessage(Message message) {
        return messageRepository.createMessage(message);
    }

    @Override
    public PagedContent<Message> getChat(Long userId, Long senderId, int page, int pageSize) {
        return messageRepository.getChat(userId,senderId,page,pageSize);
    }

    @Override
    public PagedContent<User> getUsersThatChatted(Long userId, int page, int pageSize) {
        return messageRepository.getUsersThatChatted(userId,page,pageSize);
    }
}

