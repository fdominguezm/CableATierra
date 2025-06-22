package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;

public interface MessageRepository {

    PagedContent<Message> getChats(User user, int page, int pageSize);
    PagedContent<Message> getMessages(User user, User participant, int page, int pageSize);

//    Message createMessage(Message message);
//    PagedContent<Message> getChat(Long userId, Long senderId, int page, int pageSize);
//
//    PagedContent<User> getUsersThatChatted(Long userId, int page, int pageSize);

}
