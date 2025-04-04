package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;


public interface MessageService {
    Message createMessage(Message message);
    PagedContent<Message> getChat(Long userId, Long senderId, int page, int pageSize);
    PagedContent<User> getUsersThatChatted(Long userId, int page, int pageSize);

}

