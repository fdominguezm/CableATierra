package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.forms.ProjectForm;
import ar.edu.itba.pf.api.models.*;

import java.util.List;
import java.util.Optional;

public interface ProjectService {

    // Modifiers
    Project createProject(ProjectForm projectForm, User creator);
    void saveTitleImage(Project project, byte[] image);
    void saveImage(Project project, byte[] image);
    void addMembersToProject(Project project, List<Long> memberIds);
    boolean acceptProjectMember(Long projectId, Long userId);
    boolean rejectProjectMember(Long projectId, Long userId);
    void followProject(Project project, User user);
    void unfollowProject(Project project, User user);
    void addPayment(Project project, User user, Long amount);
    void saveProjectTags( Project project,List<Long> projectTagsIds);

    void setUserPaymentConfirmedStatus(Project project, User user, Long amount);
    void setOwnerPaymentConfirmedStatus(Project project, User user, Long amount) ;
    void setOwnerPaymentRejectedStatus(Project project, User user, Long amount);

    boolean isProjectMember(Project project, User user);


    // Getters
    Optional<Project> getProjectById(Long projectId);
    PagedContent<Project> getProjects(int page, int pageSize);
    PagedContent<Long> getProjectImages(Project project, int page, int pageSize);

    PagedContent<User> getProjectMembers(Project project, int page, int pageSize);
    PagedContent<User> getProjectPendingMembers(Project project, int page, int pageSize);
    PagedContent<User> getProjectRejectedMembers(Project project, int page, int pageSize);
    PagedContent<User> getFollowers(Project project, int page, int pageSize);

    PagedContent<Project> getUserMemberProjects(User user, int page, int pageSize);
    PagedContent<Project> getUserPendingProjects(User user, int page, int pageSize);
    PagedContent<Project> getUserFollowerProjects(User user, int page, int pageSize);
    PagedContent<Project> getUserCollaborations(User user, int page, int pageSize);
    List<Tag> getProjectTags(Project project);

    Long getProjectPayments (Project project);

    PagedContent<Project> searchProjects(String query, int page, int pageSize);

    PagedContent<Tag> getAllTags(int page, int pageSize);

    // Checkers
    boolean isProjectFollower(Long projectId, Long userId);
    boolean isProjectPendingMember(Long projectId, Long userId);

    List<Payment> getProjectPaymentsData(Project project);

    Optional<Payment> getPojectUserDebt(Project project, User user);

    Optional<Payment> getPojectUserPendingPayment(Project project, User user);

    Optional<String> getMercadoPagoURL(Long projectId);
}

