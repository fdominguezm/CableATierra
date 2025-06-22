package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.Chat;
import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;


public interface MessageService {
    PagedContent<Chat> getChats(User user, int page, int pageSize);
    PagedContent<Message> getMessages(User user, User participant, int page, int pageSize);

//    Message createMessage(Message message);
//    PagedContent<Message> getChat(Long userId, Long senderId, int page, int pageSize);
//    PagedContent<User> getUsersThatChatted(Long userId, int page, int pageSize);

}

