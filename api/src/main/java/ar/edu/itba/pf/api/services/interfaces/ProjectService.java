package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.forms.ProjectForm;
import ar.edu.itba.pf.api.models.*;

import java.util.List;
import java.util.Optional;

public interface ProjectService {

    Project createProject(ProjectForm projectForm, User creator);
    void saveImage(Project project, byte[] image);
    Optional<Project> getProjectById(Long projectId);
    PagedContent<Project> getProjects(int page, int pageSize);
    void addMembersToProject(Project project, List<Long> memberIds);
    PagedContent<User> getProjectMembers(Project project, int page, int pageSize);
    PagedContent<User> getProjectPendingMembers(Project project, int page, int pageSize);
    PagedContent<User> getProjectRejectedMembers(Project project, int page, int pageSize);
    boolean acceptProjectMember(Long projectId, Long userId);
    boolean rejectProjectMember(Long projectId, Long userId);
    void followProject(Project project, User user);
    PagedContent<User> getFollowers(Project project, int page, int pageSize);
    PagedContent<Project> getUserMemberProjects(User user, int page, int pageSize);
    PagedContent<Project> getUserPendingProjects(User user, int page, int pageSize);
    PagedContent<Project> getUserFollowerProjects(User user, int page, int pageSize);


//    List<User> getProjectFollowers(Long projectId);
//    List<Payment> getProjectPayments(Long projectId);
//    List<Long> getProjectImages(Long projectId);
}

