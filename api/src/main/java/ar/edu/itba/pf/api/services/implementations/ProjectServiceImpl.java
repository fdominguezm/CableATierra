package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.exceptions.specifics.UserNotFoundException;
import ar.edu.itba.pf.api.forms.ProjectForm;
import ar.edu.itba.pf.api.models.*;
import ar.edu.itba.pf.api.services.interfaces.NotificationService;
import ar.edu.itba.pf.api.repositories.interfaces.ProjectRepository;
import ar.edu.itba.pf.api.services.interfaces.ImageService;
import ar.edu.itba.pf.api.services.interfaces.ProjectService;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final UserService userService;
    private final ImageService imageService;
    private final NotificationService notificationService;

    @Override
    public Project createProject(ProjectForm projectForm, User creator) {
        Project project = new Project();
        project.setTitle(projectForm.getTitle());
        project.setContent(projectForm.getContent());
        project.setCurrency(projectForm.getCurrency());
        project.setMercadoPagoUrl(projectForm.getMercadoPagoUrl());
        project.setMinAmount(projectForm.getMinAmount());
        project.setMaxAmount(projectForm.getMaxAmount());
        project.setCreatorId(creator.getId());
        project = projectRepository.save(project);

        ProjectMember projectMember = new ProjectMember();
        projectMember.setProject(project);
        projectMember.setUser(creator);
        projectMember.setRole(ProjectMemberRole.MEMBER);
        projectRepository.save(projectMember);

        return projectRepository.save(project);
    }

    @Override
    public void saveTitleImage(Project project, byte[] image) {
        project.setTitleImage(image);
        projectRepository.save(project);
    }

    @Override
    public void saveImage(Project project, byte[] image) {
        Image aux = imageService.create(image);
        ProjectImage projectImage = new ProjectImage();
        projectImage.setImage(aux);
        projectImage.setProject(project);
        projectRepository.save(projectImage);
    }

    @Override
    public void addMembersToProject(Project project, List<Long> memberIds) {
        for (Long memberId : memberIds) {
            User user = userService.getUserById(memberId).orElseThrow(() -> new UserNotFoundException(memberId.toString()));
            if (!project.getCreatorId().equals(user.getId())) {
                if (projectRepository.getProjectMember(project.getId(), memberId).isEmpty()) {
                    ProjectMember projectMember = new ProjectMember();
                    projectMember.setProject(project);
                    projectMember.setUser(user);
                    projectMember.setRole(ProjectMemberRole.PENDING);
                    projectRepository.save(projectMember);

                    // Notification
                    notificationService.projectMemberInvitation(memberId, project.getId());
                }
            }
        }
    }

    @Override
    public boolean acceptProjectMember(Long projectId, Long userId) {
        Optional<ProjectMember> projectMember = projectRepository.getProjectMember(projectId, userId);
        if (projectMember.isPresent()) {
            projectMember.get().setRole(ProjectMemberRole.MEMBER);
            projectRepository.save(projectMember.get());
            return true;
        }
        return false;
    }

    @Override
    public boolean rejectProjectMember(Long projectId, Long userId) {
        Optional<ProjectMember> projectMember = projectRepository.getProjectMember(projectId, userId);
        if (projectMember.isPresent()) {
            projectMember.get().setRole(ProjectMemberRole.REJECTED);
            projectRepository.save(projectMember.get());
            return true;
        }
        return false;
    }

    @Override
    public void followProject(Project project, User user) {
        ProjectFollower projectFollower = new ProjectFollower();
        projectFollower.setProject(project);
        projectFollower.setUser(user);
        projectRepository.save(projectFollower);
    }

    @Override
    public void unfollowProject(Project project, User user) {
        ProjectFollower projectFollower = new ProjectFollower();
        projectFollower.setProject(project);
        projectFollower.setUser(user);
        projectRepository.delete(projectFollower);
    }

    @Override
    public void addPayment(Project project, User user, Long amount) {
        Payment payment = new Payment();
        payment.setProject(project);
        payment.setUser(user);
        payment.setAmount(amount);
        payment.setUserPaymentStatus(PaymentStatus.PENDING);
        payment.setOwnerPaymentStatus(PaymentStatus.PENDING);
        projectRepository.save(payment);
    }

    @Override
    public void saveProjectTags( Project project, List<Long> projectTagsIds) {
        for (Long id:
             projectTagsIds) {
            ProjectTag projectTag = new ProjectTag();
            projectTag.setTagId(id);
            projectTag.setProject(project);
            projectRepository.save(projectTag);
        }

    }

    @Override
    public void setUserPaymentConfirmedStatus(Project project, User user, Long amount) {
        Optional<Payment> payment = projectRepository.getPojectUserDebt(project, user);

        if (payment.isPresent() && payment.get().getUserPaymentStatus() != PaymentStatus.CONFIRMED){
            payment.get().setUserPaymentStatus(PaymentStatus.CONFIRMED);
            projectRepository.save(payment.get());
            notificationService.userConfirmedPayment(project.getCreatorId(),user,project,amount);
        }

    }

    @Override
    public void setOwnerPaymentConfirmedStatus(Project project, User user, Long amount) {
        Optional<Payment> payment = projectRepository.getPojectUserPendingPayment(project, user);

        if (payment.isPresent() && payment.get().getUserPaymentStatus() == PaymentStatus.CONFIRMED && payment.get().getOwnerPaymentStatus() != PaymentStatus.CONFIRMED){
            payment.get().setOwnerPaymentStatus(PaymentStatus.CONFIRMED);
            projectRepository.save(payment.get());
            notificationService.ownerConfirmedPayment(user,project,amount);
        }


    }

    @Override
    public void setOwnerPaymentRejectedStatus(Project project, User user, Long amount) {
        Optional<Payment> payment = projectRepository.getPojectUserPendingPayment(project, user);

        if (payment.isPresent() && payment.get().getUserPaymentStatus() == PaymentStatus.CONFIRMED && payment.get().getOwnerPaymentStatus() != PaymentStatus.CONFIRMED){
            payment.get().setUserPaymentStatus(PaymentStatus.REJECTED);
            payment.get().setOwnerPaymentStatus(PaymentStatus.REJECTED);
            projectRepository.save(payment.get());
            notificationService.ownerRejectedPayment(user, project, amount);
        }

    }


    @Override
    public Optional<Project> getProjectById(Long projectId) {
        return projectRepository.getProjectById(projectId);
    }

    @Override
    public PagedContent<Project> getProjects(int page, int pageSize) {
        return projectRepository.getProjects(page, pageSize);
    }

    @Override
    public PagedContent<Long> getProjectImages(Project project, int page, int pageSize) {
        return projectRepository.getProjectImages(project, page, pageSize);
    }

    @Override
    public PagedContent<User> getProjectMembers(Project project, int page, int pageSize) {
        return projectRepository.getProjectMembers(project, ProjectMemberRole.MEMBER, page, pageSize);
    }

    @Override
    public PagedContent<User> getProjectPendingMembers(Project project, int page, int pageSize) {
        return projectRepository.getProjectMembers(project, ProjectMemberRole.PENDING, page, pageSize);
    }

    @Override
    public PagedContent<User> getProjectRejectedMembers(Project project, int page, int pageSize) {
        return projectRepository.getProjectMembers(project, ProjectMemberRole.REJECTED, page, pageSize);
    }

    @Override
    public PagedContent<User> getFollowers(Project project, int page, int pageSize) {
        return projectRepository.getFollowers(project, page, pageSize);
    }

    @Override
    public PagedContent<Project> getUserMemberProjects(User user, int page, int pageSize) {
        return projectRepository.getUserMemberProjects(user, ProjectMemberRole.MEMBER, page, pageSize);
    }

    @Override
    public PagedContent<Project> getUserPendingProjects(User user, int page, int pageSize) {
        return projectRepository.getUserMemberProjects(user, ProjectMemberRole.PENDING, page, pageSize);
    }

    @Override
    public PagedContent<Project> getUserFollowerProjects(User user, int page, int pageSize) {
        return projectRepository.getUserFollowerProjects(user, page, pageSize);
    }

    @Override
    public PagedContent<Project> getUserCollaborations(User user, int page, int pageSize) {
        return projectRepository.getUserCollaborations(user, page, pageSize);
    }

    @Override
    public List<Tag> getProjectTags(Project project) {
        return projectRepository.getProjectTags(project);
    }


    @Override
    public Long getProjectPayments(Project project) {
        return projectRepository.getProjectPayments(project);
    }

    @Override
    public PagedContent<Project> searchProjects(String query, int page, int pageSize) {
        return projectRepository.searchProjects(query, page, pageSize);
    }

    @Override
    public PagedContent<Tag> getAllTags(int page, int pageSize) {
        return projectRepository.getAllTags(page, pageSize);
    }


    @Override
    public boolean isProjectMember(Project project, User user) {
        Optional<ProjectMember> getProjectMember = projectRepository.getProjectMember(project.getId(), user.getId());
        return getProjectMember.isPresent() && getProjectMember.get().getRole().equals(ProjectMemberRole.MEMBER);
    }

    @Override
    public boolean isProjectFollower(Long projectId, Long userId) {
        return projectRepository.findProjectFollower(projectId, userId).isPresent();
    }

    @Override
    public boolean isProjectPendingMember(Long projectId, Long userId) {
        Optional<ProjectMember> projectMember = projectRepository.getProjectMember(projectId, userId);
        return projectMember.isPresent() && projectMember.get().getRole().equals(ProjectMemberRole.PENDING);
    }

    @Override
    public List<Payment> getProjectPaymentsData(Project project) {
        return projectRepository.getProjectPaymentsData(project);
    }

    @Override
    public Optional<Payment> getPojectUserDebt(Project project, User user) {
        return projectRepository.getPojectUserDebt(project, user);
    }

    @Override
    public Optional<Payment> getPojectUserPendingPayment(Project project, User user) {
        return projectRepository.getPojectUserPendingPayment(project, user);
    }

    @Override
    public Optional<String> getMercadoPagoURL(Long projectId) {
        return projectRepository.getMercadoPagoURL(projectId);
    }
}

