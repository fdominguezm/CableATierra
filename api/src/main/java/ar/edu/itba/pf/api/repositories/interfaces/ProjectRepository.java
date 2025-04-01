package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.*;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository {

    Project save(Project project);
    Optional<Project> getProjectById(Long projectId);
    PagedContent<Project> getProjects(int page, int pageSize);
    void addMemberToProject(Project project, User member);
    PagedContent<User> getProjectMembers(Project project, ProjectMemberRole role, int page, int pageSize);
    boolean updateProjectMember(Long projectId, Long userId, ProjectMemberRole role);
    void followProject(Project project, User user);
    PagedContent<User> getFollowers(Project project, int page, int pageSize);
    PagedContent<Project> getUserMemberProjects(User user, ProjectMemberRole role, int page, int pageSize);
    PagedContent<Project> getUserFollowerProjects(User user, int page, int pageSize);

//    List<User> findProjectMembers(Long projectId);
//    List<User> findProjectFollowers(Long projectId);
//    List<Payment> findProjectPayments(Long projectId);
//    List<Long> findProjectImages(Long projectId);
}
