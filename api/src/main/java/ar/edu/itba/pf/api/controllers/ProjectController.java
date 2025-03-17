package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Payment;
import ar.edu.itba.pf.api.services.interfaces.ProjectService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/projects")
@Component
@Slf4j
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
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

