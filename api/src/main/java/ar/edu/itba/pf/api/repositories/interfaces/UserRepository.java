package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.*;

import java.util.List;
import java.util.Optional;

public interface UserRepository {

    User save(User user);
    UserTag save(UserTag tag);
    Optional<User> getUserByEmail(String email);
    Optional<User> getUserById(Long userId);
    PagedContent<User> searchUsersByName(User user, String name, int page, int pageSize);
    boolean emailExists(String email);
    PagedContent<User> getFollowers(Long userId, int page, int pageSize);
    PagedContent<User> searchFollowers(Long userId, String name, int page, int pageSize);
    PagedContent<User> getFollowing(Long userId, int page, int pageSize);
    PagedContent<User> searchFollowing(Long userId, String name, int page, int pageSize);
    PagedContent<User> getFriends(Long userId, int page, int pageSize);
    List<Tag> getUserTags(Long userId);
    PagedContent<User> searchFriends(Long userId, String name, int page, int pageSize);
    void followUser(User user, User follower);
    void unfollowUser(User user, User follower);

    Optional<UserFollower> findUserFollower(Long userId, Long followerId);
}
