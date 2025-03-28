package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.Post;

import java.util.List;
import java.util.Optional;

public interface UserRepository {

    User save(User user);
    Optional<User> getUserByEmail(String email);
    Optional<User> getUserById(Long userId);
    PagedContent<User> searchUsersByName(String name, int page, int pageSize);
    boolean emailExists(String email);
    PagedContent<User> getFollowers(Long userId, int page, int pageSize);
    PagedContent<User> searchFollowers(Long userId, String name, int page, int pageSize);
    PagedContent<User> getFollowing(Long userId, int page, int pageSize);
    PagedContent<User> searchFollowing(Long userId, String name, int page, int pageSize);
    PagedContent<User> getFriends(Long userId, int page, int pageSize);
    PagedContent<User> searchFriends(Long userId, String name, int page, int pageSize);
    void followUser(User user, User follower);
}
