package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.*;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository {

    Project save(Project project);
    ProjectMember save(ProjectMember projectMember);
    ProjectFollower save(ProjectFollower projectFollower);
    void delete(ProjectFollower projectFollower);
    ProjectImage save(ProjectImage projectImage);
    Payment save(Payment payment);
    ProjectTag save(ProjectTag tag);

    Optional<ProjectMember> getProjectMember(Long projectId, Long userId);
    Optional<Project> getProjectById(Long projectId);
    PagedContent<Project> getProjects(int page, int pageSize);
    PagedContent<Long> getProjectImages(Project project, int page, int pageSize);

    PagedContent<User> getProjectMembers(Project project, ProjectMemberRole role, int page, int pageSize);
    PagedContent<User> getFollowers(Project project, int page, int pageSize);

    List<Tag> getProjectTags(Project project);

    PagedContent<Project> getUserMemberProjects(User user, ProjectMemberRole role, int page, int pageSize);
    PagedContent<Project> getUserFollowerProjects(User user, int page, int pageSize);
    PagedContent<Project> getUserCollaborations(User user, int page, int pageSize);

    Long getProjectPayments (Project project);

    PagedContent<Project> searchProjects(String query, int page, int pageSize);

    Optional<ProjectFollower> findProjectFollower(Long projectId, Long userId);

    PagedContent<Tag> getAllTags(int page, int pageSize);

    List<Payment> getProjectPaymentsData(Project project);

    Optional<Payment> getPojectUserDebt(Project project, User user);
    Optional<Payment> getPojectUserPendingPayment(Project project, User user);

    Optional<String> getMercadoPagoURL(Long projectId);

    }
