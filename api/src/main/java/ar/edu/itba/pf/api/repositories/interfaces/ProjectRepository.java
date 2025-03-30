package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.Payment;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.User;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository {

    Project save(Project project);
    Optional<Project> getProjectById(Long projectId);

    List<User> findProjectMembers(Long projectId);
    List<User> findProjectFollowers(Long projectId);
    List<Payment> findProjectPayments(Long projectId);
    List<Long> findProjectImages(Long projectId);
}
