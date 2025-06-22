package ar.edu.itba.pf.api.services.implementations;


import ar.edu.itba.pf.api.dtos.MessageDTO;
import ar.edu.itba.pf.api.dtos.UserDTO;
import ar.edu.itba.pf.api.models.Chat;
import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.repositories.interfaces.MessageRepository;
import ar.edu.itba.pf.api.services.interfaces.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class MessageServiceImpl implements MessageService {

    private final MessageRepository messageRepository;

    @Autowired
    public MessageServiceImpl(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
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


//    @Override
//    public Message createMessage(Message message) {
//        return messageRepository.createMessage(message);
//    }
//
//    @Override
//    public PagedContent<Message> getChat(Long userId, Long senderId, int page, int pageSize) {
//        return messageRepository.getChat(userId,senderId,page,pageSize);
//    }
//
//    @Override
//    public PagedContent<User> getUsersThatChatted(Long userId, int page, int pageSize) {
//        return messageRepository.getUsersThatChatted(userId,page,pageSize);
//    }
}

