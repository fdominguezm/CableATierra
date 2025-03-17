package ar.edu.itba.pf.api.services.implementations;


import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.repositories.interfaces.MessageRepository;
import ar.edu.itba.pf.api.services.interfaces.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MessageServiceImpl implements MessageService {

    private final MessageRepository messageRepository;

    @Autowired
    public MessageServiceImpl(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    @Override
    public List<Message> getChat(Long userId, Long senderId) {
        return messageRepository.findChat(userId, senderId);
    }
}

