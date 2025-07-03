package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.*;

import java.util.List;
import java.util.Optional;

public interface UserService {

    // Modifiers
    void createUser(User user);
    void resendToken(User user);
    void resendPasswordToken(User user);
    User save(User user);
    void saveUserTags(User user, List<Long> projectTagsIds);
    void followUser(Long userId, Long followerId);
    void unfollowUser(Long userId, Long followerId);
    User saveProfilePicture(User user, byte[] image);
    User editUser(User user, String name, String password);
    Optional<User> verify(String token);
    boolean resetPassword(String token, String password);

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
    List<Tag> getUserTags(Long userId);
    PagedContent<User> searchFriends(Long userId, String name, int page, int pageSize);

    // Checkers
    boolean isUserFollowing(Long userId, Long followerId);
}

