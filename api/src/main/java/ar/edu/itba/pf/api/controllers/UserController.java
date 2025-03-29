package ar.edu.itba.pf.api.controllers;


import ar.edu.itba.pf.api.dtos.UserDTO;
import ar.edu.itba.pf.api.exceptions.specifics.UserNotFoundException;
import ar.edu.itba.pf.api.forms.PageForm;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/api/users")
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
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(UserDTO.fromUser(user));
    }

    @RequestMapping(value = "/email", method = RequestMethod.GET)
    public ResponseEntity<?> getUserByEmail(@RequestParam(name = "email") String email) {
        User user = userService.getUserByEmail(email).orElseThrow(() -> new UserNotFoundException(email));
        return ResponseEntity.ok(UserDTO.fromUser(user));
    }

    @RequestMapping(value = "/search", method = RequestMethod.GET)
    public ResponseEntity<?> searchUsersByName(@RequestParam(name = "name") String name,
                                               @Valid @ModelAttribute PageForm pageForm) {
        PagedContent<User> users = userService.searchUsersByName(name, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<UserDTO> userDTOs = users.getContent().stream().map(UserDTO::fromUser).toList();
        PagedContent<UserDTO> toReturn = new PagedContent<>(userDTOs, users.getCurrentPage(), users.getPageSize(), users.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getUserById(@PathVariable @Min(1) Long userId) {
        User user = userService.getUserById(userId).orElseThrow(() -> new UserNotFoundException(userId.toString()));
        return ResponseEntity.ok(UserDTO.fromUser(user));
    }

    @GetMapping("/{userId}/followers")
    public ResponseEntity<?> getFollowers(@PathVariable @Min(1) Long userId,
                                   @RequestParam(name = "name", required = false) String name,
                                   @Valid @ModelAttribute PageForm pageForm) {
        PagedContent<User> users;
        if (name!=null && !name.isBlank()) {
            users = userService.searchFollowers(userId, name, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        } else {
            users = userService.getFollowers(userId, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        }
        List<UserDTO> userDTOs = users.getContent().stream().map(UserDTO::fromUser).toList();
        PagedContent<UserDTO> toReturn = new PagedContent<>(userDTOs, users.getCurrentPage(), users.getPageSize(), users.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @GetMapping("/{userId}/following")
    public ResponseEntity<?> getFollowing(@PathVariable @Min(1) Long userId,
                                   @RequestParam(name = "name", required = false) String name,
                                   @Valid @ModelAttribute PageForm pageForm) {
        PagedContent<User> users;
        if (name!=null && !name.isBlank()) {
            users = userService.searchFollowing(userId, name, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        } else {
            users = userService.getFollowing(userId, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        }
        List<UserDTO> userDTOs = users.getContent().stream().map(UserDTO::fromUser).toList();
        PagedContent<UserDTO> toReturn = new PagedContent<>(userDTOs, users.getCurrentPage(), users.getPageSize(), users.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @GetMapping("/{userId}/friends")
    public ResponseEntity<?> getFriends(@PathVariable @Min(1) Long userId,
                                 @RequestParam(name = "name", required = false) String name,
                                 @Valid @ModelAttribute PageForm pageForm) {
        PagedContent<User> users;
        if (name!=null && !name.isBlank()) {
            users = userService.searchFriends(userId, name, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        } else {
            users = userService.getFriends(userId, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        }
        List<UserDTO> userDTOs = users.getContent().stream().map(UserDTO::fromUser).toList();
        PagedContent<UserDTO> toReturn = new PagedContent<>(userDTOs, users.getCurrentPage(), users.getPageSize(), users.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @PostMapping("/{userId}/follow")
    public ResponseEntity<?> followUser(@PathVariable Long userId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (user.getId().equals(userId)){
            return ResponseEntity.badRequest().build();
        }
        userService.followUser(userId, user.getId());
        return ResponseEntity.ok().build();
    }

//    @GetMapping("/{userId}/saved-posts")
//    public List<Post> getSavedPosts(@PathVariable Long userId) {
//        return userService.getSavedPosts(userId);
//    }
//
//    @GetMapping("/{userId}/projects")
//    public List<Project> getProjects(@PathVariable Long userId) {
//        return userService.getProjects(userId);
//    }
//
//    @GetMapping("/{userId}/collaborations")
//    public List<Project> getCollaborations(@PathVariable Long userId) {
//        return userService.getCollaborations(userId);
//    }
}

