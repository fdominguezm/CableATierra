package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.Chat;
import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;

import java.util.List;
import java.util.Optional;


public interface MessageService {

    void sendMessage(User sender, User receiver, String content);
    PagedContent<Chat> getChats(User user, int page, int pageSize);
    List<Message> getMessages(User user, User participant, int pageSize);
    List<Message> getMessages(User user, User participant, Message lastMessage, int pageSize);
    Optional<Message> getMessageById(long id);


//    Message createMessage(Message message);
//    PagedContent<Message> getChat(Long userId, Long senderId, int page, int pageSize);
//    PagedContent<User> getUsersThatChatted(Long userId, int page, int pageSize);

}

