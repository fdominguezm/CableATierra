package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;

import java.util.Optional;

public interface UserService {

    // Modifiers
    User save(User user);
    void followUser(Long userId, Long followerId);
    void unfollowUser(Long userId, Long followerId);
    User saveProfilePicture(User user, byte[] image);
    User editUser(User user, String name, String password) ;

    // Getters
    boolean emailExists(String email);
    Optional<User> getUserById(Long userId);
    Optional<User> getUserByEmail(String email);
    PagedContent<User> searchUsersByName(User user, String name, int page, int pageSize);
    PagedContent<User> getFollowers(Long userId, int page, int pageSize);
    PagedContent<User> searchFollowers(Long userId, String name, int page, int pageSize);
    PagedContent<User> getFollowing(Long userId, int page, int pageSize);
    PagedContent<User> searchFollowing(Long userId, String name, int page, int pageSize);
    PagedContent<User> getFriends(Long userId, int page, int pageSize);
    PagedContent<User> searchFriends(Long userId, String name, int page, int pageSize);

    // Checkers
    boolean isUserFollowing(Long userId, Long followerId);
}

