package ar.edu.itba.pf.api.controllers;


import ar.edu.itba.pf.api.config.AuthUser;
import ar.edu.itba.pf.api.dtos.UserDTO;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Post;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.websocket.server.PathParam;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/users")
@Component
@Slf4j
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if(authentication.isAuthenticated()) {
            User user = (User) authentication.getPrincipal();
            return ResponseEntity.ok(UserDTO.fromUser(user));
        }
        else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
    }

    @GetMapping("/email")
    public Optional<User> getUserByEmail(@PathVariable String email) {
        return userService.getUserByEmail(email);
    }

    @GetMapping("/search")
    public List<User> searchUsersByName(@RequestParam String name) {
        return userService.searchUsersByName(name);
    }

    @GetMapping("/{userId}/followers")
    public List<User> getFollowers(@PathVariable Long userId) {
        return userService.getFollowers(userId);
    }

    @GetMapping("/{userId}/following")
    public List<User> getFollowing(@PathVariable Long userId) {
        return userService.getFollowing(userId);
    }

    @GetMapping("/{userId}/saved-posts")
    public List<Post> getSavedPosts(@PathVariable Long userId) {
        return userService.getSavedPosts(userId);
    }

    @GetMapping("/{userId}/projects")
    public List<Project> getProjects(@PathVariable Long userId) {
        return userService.getProjects(userId);
    }

    @GetMapping("/{userId}/collaborations")
    public List<Project> getCollaborations(@PathVariable Long userId) {
        return userService.getCollaborations(userId);
    }
}

