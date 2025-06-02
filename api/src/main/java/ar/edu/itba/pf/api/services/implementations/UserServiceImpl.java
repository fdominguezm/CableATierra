package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.exceptions.specifics.UserNotFoundException;
import ar.edu.itba.pf.api.models.*;
import ar.edu.itba.pf.api.notifications.services.NotificationService;
import ar.edu.itba.pf.api.repositories.interfaces.UserRepository;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final NotificationService notificationService;

    @Override
    public User save(User user) {
        return userRepository.save(user);
    }

    @Override
    public void saveUserTags(User user, List<Long> userTagsIds) {
        for (Long id:
                userTagsIds) {
            UserTag userTag = new UserTag();
            userTag.setTagId(id);
            userTag.setUser(user);
            userRepository.save(userTag);
        }
    }

    @Override
    public void followUser(Long userId, Long followerId) {
        User user = userRepository.getUserById(userId).orElseThrow(() -> new UserNotFoundException(userId.toString()));
        User follower = userRepository.getUserById(followerId).orElseThrow(() -> new UserNotFoundException(followerId.toString()));
        userRepository.followUser(user, follower);

        // Notification
        notificationService.userFollowing(userId, followerId);
    }

    @Override
    public void unfollowUser(Long userId, Long followerId) {
        User user = userRepository.getUserById(userId).orElseThrow(() -> new UserNotFoundException(userId.toString()));
        User follower = userRepository.getUserById(followerId).orElseThrow(() -> new UserNotFoundException(followerId.toString()));
        userRepository.unfollowUser(user, follower);
    }

    @Override
    public User saveProfilePicture(User user, byte[] image) {
        user.setProfilePicture(image);
        return userRepository.save(user);
    }

    @Override
    public User editUser(User user, String name, String password)  {
        user.setName(name);

        if(password != null){
            user.setPassword(password);
        }

        return userRepository.save(user);
    }


    @Override
    public boolean emailExists(String email) {
        return userRepository.emailExists(email);
    }

    @Override
    public Optional<User> getUserById(Long userId) {
        return userRepository.getUserById(userId);
    }

    @Override
    public Optional<User> getUserByEmail(String email) {
        return userRepository.getUserByEmail(email);
    }

    @Override
    public PagedContent<User> searchUsersByName(User user, String name, int page, int pageSize) {
        return userRepository.searchUsersByName(user, name, page, pageSize);
    }

    @Override
    public PagedContent<User> getFollowers(Long userId, int page, int pageSize) {
        return userRepository.getFollowers(userId, page, pageSize);
    }

    @Override
    public PagedContent<User> searchFollowers(Long userId, String name, int page, int pageSize) {
        return userRepository.searchFollowers(userId, name, page, pageSize);
    }

    @Override
    public PagedContent<User> getFollowing(Long userId, int page, int pageSize) {
        return userRepository.getFollowing(userId, page, pageSize);
    }

    @Override
    public PagedContent<User> searchFollowing(Long userId, String name, int page, int pageSize) {
        return userRepository.searchFollowing(userId, name, page, pageSize);
    }

    @Override
    public PagedContent<User> getFriends(Long userId, int page, int pageSize) {
        return userRepository.getFriends(userId, page, pageSize);
    }

    @Override
    public List<Tag> getUserTags(Long userId) {
        return userRepository.getUserTags(userId);
    }

    @Override
    public PagedContent<User> searchFriends(Long userId, String name, int page, int pageSize) {
        return userRepository.searchFriends(userId, name, page, pageSize);
    }


    @Override
    public boolean isUserFollowing(Long userId, Long followerId) {
        return userRepository.findUserFollower(userId, followerId).isPresent();
    }
}

