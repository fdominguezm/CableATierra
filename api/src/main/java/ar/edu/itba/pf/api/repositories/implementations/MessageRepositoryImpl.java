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
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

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
        int totalCount = ((Number) entityManager.createNativeQuery(
                        "SELECT COUNT(*) FROM (" +
                                "   SELECT CASE " +
                                "       WHEN m.sender_id = :userId THEN m.receiver_id " +
                                "       ELSE m.sender_id " +
                                "   END AS userId " +
                                "   FROM messages m " +
                                "   WHERE m.sender_id = :userId OR m.receiver_id = :userId " +
                                "   GROUP BY userId" +
                                ") AS user_conversations")
                .setParameter("userId", userId)
                .getSingleResult()).intValue();



        List<Long> userIds = entityManager.createNativeQuery(
                        "SELECT CASE " +
                                "           WHEN m.sender_id = :userId THEN m.receiver_id " +
                                "           ELSE m.sender_id " +
                                "       END AS userId " +
                                "FROM messages m " +
                                "WHERE m.sender_id = :userId OR m.receiver_id = :userId " +
                                "GROUP BY userId " +
                                "ORDER BY MAX(m.time_stamp) DESC")
                .setParameter("userId", userId)
                .setMaxResults(pageSize)
                .setFirstResult((page - 1) * pageSize)
                .getResultList();


        if (userIds.isEmpty()){
            return new PagedContent<>(
                    Collections.emptyList(),
                    page,
                    pageSize,
                    totalCount
            );
        }


        List<User> unorderedUsers = entityManager.createQuery("FROM User WHERE id IN :ids", User.class)
                .setParameter("ids", userIds)
                .getResultList();

        // Creamos un Map de id -> User
        Map<Long, User> userMap = unorderedUsers.stream()
                .collect(Collectors.toMap(User::getId, u -> u));

        // Reordenamos según userIds
        List<User> content = userIds.stream()
                .map(userMap::get)
                .filter(Objects::nonNull)
                .collect(Collectors.toList());



        return new PagedContent<>(
                content,
                page,
                pageSize,
                totalCount
        );
    }
}
