package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.exceptions.specifics.ProjectNotFoundException;
import ar.edu.itba.pf.api.forms.ProjectForm;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Payment;
import ar.edu.itba.pf.api.services.interfaces.ProjectService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;

    @PostMapping
    public ResponseEntity<?> createProject(@RequestBody @Valid ProjectForm projectForm) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(projectService.createProject(projectForm, user));
    }

    @GetMapping("/{projectId}")
    public ResponseEntity<?> getProject(@PathVariable @Min(1) Long projectId) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        return ResponseEntity.ok(project);
    }

    @GetMapping("/{projectId}/members")
    public List<User> getProjectMembers(@PathVariable Long projectId) {
        return projectService.getProjectMembers(projectId);
    }

    @GetMapping("/{projectId}/followers")
    public List<User> getProjectFollowers(@PathVariable Long projectId) {
        return projectService.getProjectFollowers(projectId);
    }

    @GetMapping("/{projectId}/payments")
    public List<Payment> getProjectPayments(@PathVariable Long projectId) {
        return projectService.getProjectPayments(projectId);
    }

    @GetMapping("/{projectId}/images")
    public List<Long> getProjectImages(@PathVariable Long projectId) {
        return projectService.getProjectImages(projectId);
    }
}

