package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.exceptions.specifics.UserNotFoundException;
import ar.edu.itba.pf.api.models.*;
import ar.edu.itba.pf.api.repositories.interfaces.TokenRepository;
import ar.edu.itba.pf.api.services.interfaces.MailingService;
import ar.edu.itba.pf.api.services.interfaces.NotificationService;
import ar.edu.itba.pf.api.repositories.interfaces.UserRepository;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@Transactional
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final MailingService mailingService;
    private final TokenRepository tokenRepository;

    @Override
    public void createUser(User user) {
        user = userRepository.save(user);

        Token token = new Token();
        token.setToken(UUID.randomUUID().toString());
        token.setUser(user);
        token.setExpiration(LocalDateTime.now().plusMinutes(10));
        token.setType(TokenType.VERIFY_MAIL);
        token = tokenRepository.save(token);

        mailingService.sendVerificationToken(token);
    }

    @Override
    public void resendToken(User user) {
        tokenRepository.delete(user, TokenType.VERIFY_MAIL);

        Token token = new Token();
        token.setToken(UUID.randomUUID().toString());
        token.setUser(user);
        token.setExpiration(LocalDateTime.now().plusMinutes(10));
        token.setType(TokenType.VERIFY_MAIL);
        token = tokenRepository.save(token);

        mailingService.sendVerificationToken(token);
    }

    @Override
    public void resendPasswordToken(User user) {
        tokenRepository.delete(user, TokenType.FORGOT_PASSWORD);

        Token token = new Token();
        token.setToken(UUID.randomUUID().toString());
        token.setUser(user);
        token.setExpiration(LocalDateTime.now().plusMinutes(10));
        token.setType(TokenType.FORGOT_PASSWORD);
        token = tokenRepository.save(token);

        mailingService.sendResetPasswordToken(token);
    }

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
    public Optional<User> verify(String token) {
        Optional<Token> verificationToken = tokenRepository.findByToken(token);
        if (verificationToken.isEmpty()
                || verificationToken.get().getExpiration().isBefore(LocalDateTime.now())) {
            return Optional.empty();
        }

        tokenRepository.delete(token);

        User user = verificationToken.get().getUser();
        user.setVerified(true);
        user = userRepository.save(user);
        return Optional.of(user);
    }

    @Override
    public boolean resetPassword(String token, String password) {
        Optional<Token> resetToken = tokenRepository.findByToken(token);
        if (resetToken.isEmpty()
                || resetToken.get().getExpiration().isBefore(LocalDateTime.now())) {
            return false;
        }

        tokenRepository.delete(token);

        User user = resetToken.get().getUser();
        user.setPassword(password);
        userRepository.save(user);
        return true;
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

