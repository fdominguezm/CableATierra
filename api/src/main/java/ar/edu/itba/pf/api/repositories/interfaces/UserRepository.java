package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.Post;

import java.util.List;
import java.util.Optional;

public interface UserRepository {

    User save(User user);

    Optional<User> findByEmail(String email);

    List<User> findByNameContaining(String name);

    boolean existsByEmail(String email);

    List<User> findFollowers(Long userId);

    List<User> findFollowing(Long userId);

    List<Post> findSavedPosts(Long userId);

    List<Project> findProjects(Long userId);

    List<Project> findCollaborations(Long userId);
}
