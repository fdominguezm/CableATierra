package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Post;
import ar.edu.itba.pf.api.models.Project;
import java.util.List;
import java.util.Optional;

public interface UserService {
    User save(User user);
    Optional<User> getUserByEmail(String email);
    List<User> searchUsersByName(String name);
    boolean emailExists(String email);
    List<User> getFollowers(Long userId);
    List<User> getFollowing(Long userId);
    List<Post> getSavedPosts(Long userId);
    List<Project> getProjects(Long userId);
    List<Project> getCollaborations(Long userId);
}

