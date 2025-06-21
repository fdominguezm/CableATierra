package ar.edu.itba.pf.api.sse.repository;

import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.PostComment;
import ar.edu.itba.pf.api.sse.models.SseMessage;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import jakarta.persistence.TypedQuery;
import org.springframework.stereotype.Repository;

import java.util.Collections;
import java.util.List;

@Repository
@SuppressWarnings({"unchecked", "all"})
public class SseMessageRepository {

    @PersistenceContext
    private EntityManager entityManager;

    public SseMessage save(SseMessage message) {
        return entityManager.merge(message);
    }

    public PagedContent<SseMessage> getLastChats(Long userId, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM (\n" +
                "  SELECT 1\n" +
                "  FROM sse_message\n" +
                "  WHERE sender_id = :userId OR receiver_id = :userId\n" +
                "  GROUP BY LEAST(sender_id, receiver_id), GREATEST(sender_id, receiver_id)\n" +
                ") AS sub\n";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("userId", userId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

//        str = "SELECT DISTINCT ON (LEAST(sender_id, receiver_id), GREATEST(sender_id, receiver_id)) id\n" +
//                "FROM sse_message\n" +
//                "WHERE sender_id = :userId OR receiver_id = :userId\n" +
//                "ORDER BY LEAST(sender_id, receiver_id), GREATEST(sender_id, receiver_id), timestamp DESC;\n";
        str = "SELECT id FROM (\n" +
                "SELECT DISTINCT ON (LEAST(sender_id, receiver_id), GREATEST(sender_id, receiver_id)) id, timestamp\n" +
                "FROM sse_message\n" +
                "WHERE sender_id = :userId OR receiver_id = :userId\n" +
                "ORDER BY\n" +
                "    LEAST(sender_id, receiver_id),\n" +
                "    GREATEST(sender_id, receiver_id),\n" +
                "    timestamp DESC\n" +
                ") AS aux ORDER BY timestamp DESC;";

        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("userId", userId);
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<SseMessage> query = entityManager.createQuery("FROM SseMessage WHERE id IN :ids ORDER BY timestamp DESC", SseMessage.class);
        query.setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    public PagedContent<SseMessage> getMessages(Long userId, Long receiverId, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM sse_message " +
                "WHERE (sender_id = :userId AND receiver_id = :receiverId) OR " +
                "(sender_id = :receiverId AND receiver_id = :userId)";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("userId", userId);
        countQuery.setParameter("receiverId", receiverId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT id FROM sse_message " +
                "WHERE (sender_id = :userId AND receiver_id = :receiverId) OR " +
                "(sender_id = :receiverId AND receiver_id = :userId) ORDER BY timestamp DESC";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("userId", userId);
        nativeQuery.setParameter("receiverId", receiverId);
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<SseMessage> query = entityManager.createQuery("FROM SseMessage WHERE id IN :ids ORDER BY timestamp DESC", SseMessage.class);
        query.setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }
}
