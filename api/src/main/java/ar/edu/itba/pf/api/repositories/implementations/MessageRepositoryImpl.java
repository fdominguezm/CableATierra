package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.repositories.interfaces.MessageRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;

import java.util.Collections;
import java.util.List;

@Repository
public class MessageRepositoryImpl implements MessageRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Message createMessage(Message message) {
        return entityManager.merge(message);
    }

    @Override
    public PagedContent<Message> getChat(Long userId, Long senderId, int page, int pageSize) {
        int totalCount = ((Number) entityManager.createNativeQuery("SELECT count(*) FROM messages m WHERE (m.sender_id = :userId AND m.receiver_id = :senderId) OR (m.sender_id = :senderId AND m.receiver_id = :userId)")
                .setParameter("userId", userId)
                .setParameter("senderId", senderId)
                .getSingleResult()).intValue();

        List<Long> messagesIds = entityManager.createNativeQuery("SELECT id FROM messages m WHERE (m.sender_id = :userId AND m.receiver_id = :senderId) OR (m.sender_id = :senderId AND m.receiver_id = :userId) ORDER BY m.time_stamp DESC")
                .setParameter("userId", userId)
                .setParameter("senderId", senderId)
                .setMaxResults(pageSize)
                .setFirstResult((page-1)*pageSize)
                .getResultList();

        if (messagesIds.isEmpty()){
            return new PagedContent<>(
                    Collections.emptyList(),
                    page,
                    pageSize,
                    totalCount
            );
        }

        if(messagesIds.isEmpty()){
            return new PagedContent<>(
                    Collections.emptyList(),
                    page,
                    pageSize,
                    totalCount
            );
        }

        List<Message> content = entityManager.createQuery("FROM Message WHERE id in :ids",Message.class)
                .setParameter("ids", messagesIds)
                .getResultList();



        return new PagedContent<>(
                content,
                page,
                pageSize,
                totalCount
        );
    }

    @Override
    public PagedContent<User> getUsersThatChatted(Long userId, int page, int pageSize) {
        int totalCount = ((Number)entityManager.createNativeQuery(
                        "SELECT COUNT(DISTINCT userId) FROM (" +
                                "SELECT m.sender_id AS userId FROM messages m WHERE m.receiver_id = :userId " +
                                "UNION " +
                                "SELECT m.receiver_id AS userId FROM messages m WHERE m.sender_id = :userId) AS combined")
                .setParameter("userId", userId)
                .getSingleResult()).intValue();


        List<Long> messagesIds = entityManager.createNativeQuery(
                        "SELECT DISTINCT userId FROM (" +
                                "SELECT m.sender_id AS userId FROM messages m WHERE m.receiver_id = :userId " +
                                "UNION " +
                                "SELECT m.receiver_id AS userId FROM messages m WHERE m.sender_id = :userId) AS combined")
                .setParameter("userId", userId)
                .setMaxResults(pageSize)
                .setFirstResult((page - 1) * pageSize)
                .getResultList();

        if (messagesIds.isEmpty()){
            return new PagedContent<>(
                    Collections.emptyList(),
                    page,
                    pageSize,
                    totalCount
            );
        }


        List<User> content = entityManager.createQuery("FROM User WHERE id in :ids",User.class)
                .setParameter("ids", messagesIds)
                .getResultList();



        return new PagedContent<>(
                content,
                page,
                pageSize,
                totalCount
        );
    }
}
