package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.Message;
import java.util.List;

public interface MessageService {
    List<Message> getChat(Long userId, Long senderId);
}

