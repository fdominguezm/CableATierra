package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.forms.ProjectForm;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Payment;
import java.util.List;
import java.util.Optional;

public interface ProjectService {

    Project createProject(ProjectForm projectForm, User creator);
    Optional<Project> getProjectById(Long projectId);

    List<User> getProjectMembers(Long projectId);
    List<User> getProjectFollowers(Long projectId);
    List<Payment> getProjectPayments(Long projectId);
    List<Long> getProjectImages(Long projectId);
}

