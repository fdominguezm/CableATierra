package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.repositories.interfaces.MessageRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class MessageRepositoryImpl implements MessageRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public List<Message> findChat(Long userId, Long senderId) {
        return entityManager.createQuery("SELECT m FROM Message m WHERE (m.senderId = :userId AND m.receiverId = :senderId) OR (m.senderId = :senderId AND m.receiverId = :userId) ORDER BY m.timestamp ASC", Message.class)
                .setParameter("userId", userId)
                .setParameter("senderId", senderId)
                .getResultList();
    }
}
