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
    public UserTag save(UserTag tag) {
        return entityManager.merge(tag);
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
    public PagedContent<User> searchUsersByName(User user, String name, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM users WHERE name ILIKE '%" + name + "%' AND id != :userId";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("userId", user.getId());
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT id FROM users WHERE name ILIKE '%" + name + "%' AND id != :userId";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("userId", user.getId());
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
        Query countQuery = entityManager.createNativeQuery("SELECT COUNT(*) FROM followers WHERE user_id = :id");
        countQuery.setParameter("id", userId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        Query nativeQuery = entityManager.createNativeQuery("SELECT follower_user_id FROM followers WHERE user_id = :id");
        nativeQuery.setParameter("id", userId);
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
        String str = "SELECT COUNT(*) FROM followers INNER JOIN users on followers.follower_user_id = users.id " +
                "WHERE user_id = :id AND users.name ILIKE '%" + name + "%'";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("id", userId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT follower_user_id FROM followers INNER JOIN users on followers.follower_user_id = users.id " +
                "WHERE user_id = :id AND users.name ILIKE '%" + name + "%'";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("id", userId);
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
        Query countQuery = entityManager.createNativeQuery("SELECT COUNT(*) FROM followers WHERE follower_user_id = :id");
        countQuery.setParameter("id", userId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        Query nativeQuery = entityManager.createNativeQuery("SELECT user_id FROM followers WHERE follower_user_id = :id");
        nativeQuery.setParameter("id", userId);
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
                "WHERE follower_user_id = :id AND users.name ILIKE '%"+ name + "%'";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("id", userId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT user_id FROM followers INNER JOIN users on followers.user_id = users.id " +
                "WHERE follower_user_id = :id AND users.name ILIKE '%"+ name + "%'";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("id", userId);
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
        String str = "SELECT COUNT(*) FROM followers f1 INNER JOIN followers f2 ON f1.follower_user_id = f2.user_id " +
                "WHERE f1.follower_user_id = :id AND f1.user_id = f2.follower_user_id";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("id", userId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT f1.user_id FROM followers f1 INNER JOIN followers f2 ON f1.follower_user_id = f2.user_id " +
                "WHERE f1.follower_user_id = :id AND f1.user_id = f2.follower_user_id";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("id", userId);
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
    public List<Tag> getUserTags(Long userId) {
        String str = "SELECT tag_id FROM user_tags WHERE user_id = :userId";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("userId", userId);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return Collections.emptyList();

        final TypedQuery<Tag> query = entityManager.createQuery("FROM Tag WHERE id IN :ids", Tag.class)
                .setParameter("ids", idList);

        return query.getResultList();
    }

    @Override
    public PagedContent<User> searchFriends(Long userId, String name, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM followers f1 INNER JOIN followers f2 ON f1.follower_user_id = f2.user_id " +
                "INNER JOIN users u on f1.user_id = u.id " +
                "WHERE f1.follower_user_id = :id AND f1.user_id = f2.follower_user_id AND name ILIKE '%"+ name + "%'";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("id", userId);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT u.id FROM followers f1 INNER JOIN followers f2 ON f1.follower_user_id = f2.user_id " +
                "INNER JOIN users u on f1.user_id = u.id " +
                "WHERE f1.follower_user_id = :id AND f1.user_id = f2.follower_user_id AND name ILIKE '%"+ name + "%'";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("id", userId);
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
        Optional<UserFollower> maybeUserFollower = entityManager.createQuery(
                "FROM UserFollower WHERE user.id = :userId AND follower.id = :followerId", UserFollower.class)
                .setParameter("userId", user.getId())
                .setParameter("followerId", follower.getId())
                .getResultStream().findFirst();

        if (!maybeUserFollower.isPresent()) {
            UserFollower userFollower = new UserFollower();
            userFollower.setUser(user);
            userFollower.setFollower(follower);
            entityManager.merge(userFollower);
        }
    }

    @Override
    public void unfollowUser(User user, User follower) {
        entityManager.createQuery("DELETE FROM UserFollower WHERE user.id = :userId AND follower.id = :followerId")
                .setParameter("userId", user.getId())
                .setParameter("followerId", follower.getId())
                .executeUpdate();
    }

    @Override
    public Optional<UserFollower> findUserFollower(Long userId, Long followerId) {
        return entityManager.createQuery(
                "FROM UserFollower WHERE user.id = :userId AND follower.id = :followerId", UserFollower.class)
                .setParameter("userId", userId)
                .setParameter("followerId", followerId)
                .getResultStream().findFirst();
    }
}
