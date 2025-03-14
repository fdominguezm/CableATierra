package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.Message;

import java.util.List;

public interface MessageRepository {
    List<Message> findChat(Long userId, Long senderId);

}
