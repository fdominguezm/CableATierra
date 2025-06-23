package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.repositories.interfaces.MessageRepository;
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
}
