package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.*;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository {

    Project save(Project project);
    ProjectMember save(ProjectMember projectMember);
    ProjectFollower save(ProjectFollower projectFollower);
    ProjectImage save(ProjectImage projectImage);

    Optional<ProjectMember> getProjectMember(Long projectId, Long userId);
    Optional<Project> getProjectById(Long projectId);
    PagedContent<Project> getProjects(int page, int pageSize);
    PagedContent<Long> getProjectImages(Project project, int page, int pageSize);

    PagedContent<User> getProjectMembers(Project project, ProjectMemberRole role, int page, int pageSize);
    PagedContent<User> getFollowers(Project project, int page, int pageSize);

    PagedContent<Project> getUserMemberProjects(User user, ProjectMemberRole role, int page, int pageSize);
    PagedContent<Project> getUserFollowerProjects(User user, int page, int pageSize);

//    void saveProjectImage(ProjectImage projectImage);
//    void addMemberToProject(Project project, User member);
//    boolean updateProjectMember(Long projectId, Long userId, ProjectMemberRole role);
//    void followProject(Project project, User user);
}
