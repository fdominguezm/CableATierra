package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.*;
import ar.edu.itba.pf.api.repositories.interfaces.UserRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import jakarta.persistence.TypedQuery;
import org.springframework.stereotype.Repository;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Repository
@SuppressWarnings({"unchecked", "all"})
public class UserRepositoryImpl implements UserRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public User save(User user) {
        return entityManager.merge(user);
    }

    @Override
    public Optional<User> getUserByEmail(String email) {
        return entityManager.createQuery("SELECT u FROM User u WHERE u.email = :email", User.class)
                .setParameter("email", email)
                .getResultStream().findFirst();
    }

    @Override
    public Optional<User> getUserById(Long userId) {
        return entityManager.createQuery("SELECT u FROM User u WHERE u.id = :userId", User.class)
                .setParameter("userId", userId)
                .getResultStream().findFirst();
    }

    @Override
    public PagedContent<User> searchUsersByName(String name, int page, int pageSize) {
        Query countQuery = entityManager.createNativeQuery("SELECT COUNT(*) FROM users WHERE name LIKE ?");
        countQuery.setParameter(1, "'%" + name + "%'");
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        Query nativeQuery = entityManager.createNativeQuery("SELECT id FROM users WHERE name LIKE ?");
        nativeQuery.setParameter(1, "'%" + name + "%'");
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<User> query = entityManager.createQuery("FROM User WHERE id IN :ids", User.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public boolean emailExists(String email) {
        Long count = entityManager.createQuery("SELECT COUNT(u) FROM User u WHERE u.email = :email", Long.class)
                .setParameter("email", email)
                .getSingleResult();
        return count > 0;
    }

    @Override
    public PagedContent<User> getFollowers(Long userId, int page, int pageSize) {
        Query countQuery = entityManager.createNativeQuery("SELECT COUNT(*) FROM followers WHERE user_id = ?");
        countQuery.setParameter(1, userId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        Query nativeQuery = entityManager.createNativeQuery("SELECT following_user_id FROM followers WHERE user_id = ?");
        nativeQuery.setParameter(1, userId);
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<User> query = entityManager.createQuery("FROM User WHERE id IN :ids", User.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public PagedContent<User> searchFollowers(Long userId, String name, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM followers INNER JOIN users on followers.following_user_id = users.id " +
                "WHERE user_id = ? AND users.name LIKE ?";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter(1, userId);
        countQuery.setParameter(2, "'%"+ name + "%'");
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT following_user_id FROM followers INNER JOIN users on followers.following_user_id = users.id " +
                "WHERE user_id = ? AND NAME LIKE ?";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter(1, userId);
        countQuery.setParameter(2, "'%"+ name + "%'");
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<User> query = entityManager.createQuery("FROM User WHERE id IN :ids", User.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public PagedContent<User> getFollowing(Long userId, int page, int pageSize) {
        Query countQuery = entityManager.createNativeQuery("SELECT COUNT(*) FROM followers WHERE following_user_id = ?");
        countQuery.setParameter(1, userId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        Query nativeQuery = entityManager.createNativeQuery("SELECT user_id FROM followers WHERE following_user_id = ?");
        nativeQuery.setParameter(1, userId);
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<User> query = entityManager.createQuery("FROM User WHERE id IN :ids", User.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public PagedContent<User> searchFollowing(Long userId, String name, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM followers INNER JOIN users on followers.user_id = users.id " +
                "WHERE following_user_id = ? AND users.name LIKE ?";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter(1, userId);
        countQuery.setParameter(2, "'%"+ name + "%'");
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT user_id FROM followers INNER JOIN users on followers.user_id = users.id " +
                "WHERE following_user_id = ? AND NAME LIKE ?";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter(1, userId);
        countQuery.setParameter(2, "'%"+ name + "%'");
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<User> query = entityManager.createQuery("FROM User WHERE id IN :ids", User.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public PagedContent<User> getFriends(Long userId, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM followers f1 INNER JOIN followers f2 ON f1.user_id = f2.following_user_id " +
                "WHERE f1.user_id = ? AND f1.following_user_id = f2.user_id";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter(1, userId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT f1.following_user_id FROM followers f1 INNER JOIN followers f2 ON f1.user_id = f2.following_user_id " +
                "WHERE f1.user_id = ? AND f1.following_user_id = f2.user_id";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter(1, userId);
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<User> query = entityManager.createQuery("FROM User WHERE id IN :ids", User.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public PagedContent<User> searchFriends(Long userId, String name, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM followers f1 INNER JOIN followers f2 ON f1.user_id = f2.following_user_id " +
                "INNER JOIN users u on f1.following_user_id = u.id " +
                "WHERE f1.user_id = ? AND f1.following_user_id = f2.user_id AND name LIKE ?";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter(1, userId);
        countQuery.setParameter(2, "'%"+ name + "%'");
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT u.id FROM followers f1 INNER JOIN followers f2 ON f1.user_id = f2.following_user_id " +
                "INNER JOIN users u on f1.following_user_id = u.id " +
                "WHERE f1.user_id = ? AND f1.following_user_id = f2.user_id AND name LIKE ?";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter(1, userId);
        countQuery.setParameter(2, "'%"+ name + "%'");
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<User> query = entityManager.createQuery("FROM User WHERE id IN :ids", User.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public void followUser(User user, User follower) {
        UserFollower userFollower = new UserFollower();
        userFollower.setUser(user);
        userFollower.setFollowingUser(follower);
        entityManager.merge(userFollower);
    }
}
