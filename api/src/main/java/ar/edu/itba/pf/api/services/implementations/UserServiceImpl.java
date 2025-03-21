package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Post;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.repositories.interfaces.UserRepository;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Autowired
    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public User save(User user) {
        return userRepository.save(user);
    }

    @Override
    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @Override
    public List<User> searchUsersByName(String name) {
        return userRepository.findByNameContaining(name);
    }

    @Override
    public boolean emailExists(String email) {
        return userRepository.existsByEmail(email);
    }

    @Override
    public List<User> getFollowers(Long userId) {
        return userRepository.findFollowers(userId);
    }

    @Override
    public List<User> getFollowing(Long userId) {
        return userRepository.findFollowing(userId);
    }

    @Override
    public List<Post> getSavedPosts(Long userId) {
        return userRepository.findSavedPosts(userId);
    }

    @Override
    public List<Project> getProjects(Long userId) {
        return userRepository.findProjects(userId);
    }

    @Override
    public List<Project> getCollaborations(Long userId) {
        return userRepository.findCollaborations(userId);
    }
}

