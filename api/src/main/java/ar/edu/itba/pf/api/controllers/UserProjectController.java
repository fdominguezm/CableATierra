package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.exceptions.ForbiddenException;
import ar.edu.itba.pf.api.exceptions.specifics.UserNotFoundException;
import ar.edu.itba.pf.api.forms.PageForm;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.services.interfaces.ProjectService;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users/{userId}/projects")
@RequiredArgsConstructor
public class UserProjectController {

    private final UserService userService;
    private final ProjectService projectService;

    @GetMapping("/members")
    public ResponseEntity<?> getMemberProjects(@PathVariable @Min(1) Long userId,
                                         @Valid @ModelAttribute PageForm pageForm) {
        User user = userService.getUserById(userId).orElseThrow(() -> new UserNotFoundException(userId.toString()));
        PagedContent<Project> projects = projectService.getUserMemberProjects(user, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/following")
    public ResponseEntity<?> getFollowingProjects(@PathVariable @Min(1) Long userId,
                                         @Valid @ModelAttribute PageForm pageForm) {
        User user = userService.getUserById(userId).orElseThrow(() -> new UserNotFoundException(userId.toString()));
        PagedContent<Project> projects = projectService.getUserFollowerProjects(user, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/pending")
    public ResponseEntity<?> getPendingProjects(@PathVariable @Min(1) Long userId,
                                         @Valid @ModelAttribute PageForm pageForm) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (!user.getId().equals(userId)) {
            throw new ForbiddenException(userId.toString());
        }
        PagedContent<Project> projects = projectService.getUserPendingProjects(user, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/collaborations")
    public ResponseEntity<?> getCollaborations (@PathVariable @Min(1) Long userId,
                                                @Valid @ModelAttribute PageForm pageForm) {
        User user = userService.getUserById(userId).orElseThrow(() -> new UserNotFoundException(userId.toString()));
        PagedContent<Project> projects = projectService.getUserCollaborations(user, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        return ResponseEntity.ok(projects);
    }
}
