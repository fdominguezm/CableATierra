package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.repositories.interfaces.MessageRepository;
import ar.edu.itba.pf.api.sse.models.SseMessage;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import jakarta.persistence.TypedQuery;
import org.springframework.stereotype.Repository;

import java.util.*;
import java.util.stream.Collectors;

@Repository
@SuppressWarnings({"unchecked", "all"})
public class MessageRepositoryImpl implements MessageRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Message save(Message message) {
        return entityManager.merge(message);
    }

    @Override
    public PagedContent<Message> getChats(User user, int page, int pageSize) {

        String str = "SELECT COUNT(*) FROM ( " +
                " SELECT 1 " +
                " FROM messages " +
                " WHERE sender_id = :userId OR receiver_id = :userId " +
                " GROUP BY LEAST(sender_id, receiver_id), GREATEST(sender_id, receiver_id) " +
                ") AS sub";

        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("userId", user.getId());
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT id FROM (\n" +
                "SELECT DISTINCT ON (LEAST(sender_id, receiver_id), GREATEST(sender_id, receiver_id)) id, time_stamp\n" +
                "FROM messages\n" +
                "WHERE sender_id = :userId OR receiver_id = :userId\n" +
                "ORDER BY\n" +
                " LEAST(sender_id, receiver_id),\n" +
                " GREATEST(sender_id, receiver_id),\n" +
                " time_stamp DESC\n" +
                ") AS aux ORDER BY time_stamp DESC;";

        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("userId", user.getId());
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<Message> query = entityManager.createQuery("FROM Message WHERE id IN :ids ORDER BY timestamp DESC", Message.class);
        query.setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public List<Message> getMessages(User user, User participant, int pageSize) {
        String str = "SELECT id FROM messages " +
                "WHERE (sender_id = :userId AND receiver_id = :receiverId) OR " +
                "(sender_id = :receiverId AND receiver_id = :userId) ORDER BY time_stamp DESC";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("userId", user.getId());
        nativeQuery.setParameter("receiverId", participant.getId());
        nativeQuery.setMaxResults(pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return Collections.emptyList();

        final TypedQuery<Message> query = entityManager.createQuery("FROM Message WHERE id IN :ids ORDER BY timestamp DESC", Message.class);
        query.setParameter("ids", idList);

        return query.getResultList();
    }

    @Override
    public List<Message> getMessages(User user, User participant, Message lastMessage, int pageSize) {
        String str = "SELECT id FROM messages " +
                "WHERE ((sender_id = :userId AND receiver_id = :receiverId) OR (sender_id = :receiverId AND receiver_id = :userId)) " +
                "AND time_stamp <= :lastMessageTimestamp AND id != :messageId ORDER BY time_stamp DESC";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("userId", user.getId());
        nativeQuery.setParameter("receiverId", participant.getId());
        nativeQuery.setParameter("lastMessageTimestamp", lastMessage.getTimestamp());
        nativeQuery.setParameter("messageId", lastMessage.getId());
        nativeQuery.setMaxResults(pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return Collections.emptyList();

        final TypedQuery<Message> query = entityManager.createQuery("FROM Message WHERE id IN :ids ORDER BY timestamp DESC", Message.class);
        query.setParameter("ids", idList);

        return query.getResultList();    }

    @Override
    public Optional<Message> getMessageById(long id) {
        return entityManager.createQuery("SELECT m FROM Message m WHERE m.id = :mId", Message.class)
                .setParameter("mId", id)
                .getResultStream().findFirst();
    }

    /*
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
     */
}
