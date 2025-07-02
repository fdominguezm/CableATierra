package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.dtos.UserDTO;
import ar.edu.itba.pf.api.exceptions.BadRequest;
import ar.edu.itba.pf.api.exceptions.ForbiddenException;
import ar.edu.itba.pf.api.exceptions.NotFoundException;
import ar.edu.itba.pf.api.exceptions.specifics.ProjectNotFoundException;
import ar.edu.itba.pf.api.exceptions.specifics.UserNotFoundException;
import ar.edu.itba.pf.api.forms.*;
import ar.edu.itba.pf.api.models.*;
import ar.edu.itba.pf.api.services.interfaces.NotificationService;
import ar.edu.itba.pf.api.services.interfaces.ProjectService;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import com.mercadopago.exceptions.MPApiException;
import com.mercadopago.exceptions.MPException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;
    private final NotificationService notificationService;
    private final UserService userService;



    @PostMapping
    public ResponseEntity<?> createProject(@RequestBody @Valid ProjectForm projectForm) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(projectService.createProject(projectForm, user));
    }

    @PostMapping("/{projectId}/images/title")
    public ResponseEntity<?> uploadProjectTitleImage(@PathVariable Long projectId,
                                                   @RequestParam("image") MultipartFile image) throws IOException {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (!project.getCreatorId().equals(user.getId())) {
            throw new ForbiddenException(projectId.toString());
        }
        if (image.isEmpty()) {
            throw new BadRequest("Image is empty");
        }
        projectService.saveTitleImage(project, image.getBytes());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{projectId}/images")
    public ResponseEntity<?> uploadProjectImage(@PathVariable Long projectId,
                                                @RequestParam("image") MultipartFile image) throws IOException {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (!project.getCreatorId().equals(user.getId())) {
            throw new ForbiddenException(projectId.toString());
        }
        if (image.isEmpty()) {
            throw new BadRequest("Image is empty");
        }
        projectService.saveImage(project, image.getBytes());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{projectId}/members")
    public ResponseEntity<?> addProjectMembers(@PathVariable @Min(1) Long projectId,
                                               @RequestBody @Valid ProjectMembersForm membersForm) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (!project.getCreatorId().equals(user.getId())) {
            throw new ForbiddenException(projectId.toString());
        }

        projectService.addMembersToProject(project, membersForm.getMemberIds());
        return ResponseEntity.ok().build();
    }
    @PostMapping("/{projectId}/tags")
    public ResponseEntity<?> addProjectTags(@PathVariable @Min(1) Long projectId,
                                               @RequestBody @Valid TagsForm tagsForm) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (!project.getCreatorId().equals(user.getId())) {
            throw new ForbiddenException(projectId.toString());
        }

        projectService.saveProjectTags(project, tagsForm.getTagIds());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{projectId}/accept")
    public ResponseEntity<?> acceptProject(@PathVariable Long projectId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (!projectService.acceptProjectMember(projectId, user.getId())) {
            throw new ForbiddenException(projectId.toString());
        }
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{projectId}/reject")
    public ResponseEntity<?> rejectProject(@PathVariable Long projectId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (!projectService.rejectProjectMember(projectId, user.getId())) {
            throw new ForbiddenException(projectId.toString());
        }
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{projectId}/follow")
    public ResponseEntity<?> followProject(@PathVariable Long projectId) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        projectService.followProject(project, user);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{projectId}/follow")
    public ResponseEntity<?> unfollowProject(@PathVariable Long projectId) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        projectService.unfollowProject(project, user);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{projectId}/payments")
    public ResponseEntity<?> addProjectPayment(@PathVariable @Min(1) Long projectId,
                                               @RequestBody @Valid PaymentForm paymentForm) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        projectService.addPayment(project, user, paymentForm.getAmount());

        if (projectService.getProjectPayments(project) >= project.getMinAmount()){
            List<Payment> projectPayments = projectService.getProjectPaymentsData(project);
            List<User> usersAlreadySent = new ArrayList<>();
            for (Payment p:
                 projectPayments) {
                if (!usersAlreadySent.contains(p.getUser())){
                    notificationService.paymentDueNotification(p);
                    usersAlreadySent.add(p.getUser());
                }

            }
        }

        return ResponseEntity.ok().build();
    }

    @PostMapping("/{projectId}/payment/userconfirmed")
    public ResponseEntity<?> userConfirmedProjectPayment(@PathVariable @Min(1) Long projectId,
                                               @RequestBody @Valid PaymentForm paymentForm) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        projectService.setUserPaymentConfirmedStatus(project, user, paymentForm.getAmount());

        return ResponseEntity.ok().build();
    }

    @PostMapping("/{projectId}/payment/ownerconfirmed")
    public ResponseEntity<?> ownerConfirmedProjectPayment(@PathVariable @Min(1) Long projectId,
                                                         @RequestBody @Valid PaymentConfirmationForm paymentForm) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));

        Optional<User> userThatPaid = userService.getUserById(paymentForm.getUserId());

        if (userThatPaid.isEmpty()){
            throw new UserNotFoundException("User not found");
        }

        projectService.setOwnerPaymentConfirmedStatus(project, userThatPaid.get(), paymentForm.getAmount());


        return ResponseEntity.ok().build();
    }

    @PostMapping("/{projectId}/payment/ownerrejected")
    public ResponseEntity<?> ownerRejectedProjectPayment(@PathVariable @Min(1) Long projectId,
                                                         @RequestBody @Valid PaymentConfirmationForm paymentForm) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        Optional<User> userThatPaid = userService.getUserById(paymentForm.getUserId());

        if (userThatPaid.isEmpty()){
            throw new UserNotFoundException("User not found");
        }

        projectService.setOwnerPaymentRejectedStatus(project, userThatPaid.get(), paymentForm.getAmount());

        return ResponseEntity.ok().build();
    }

    @GetMapping("/{project_id}/debt")
    public ResponseEntity<?> getUserProjectDebt(@PathVariable("project_id") @Min(1) Long projectId) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));

        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        Optional<Payment> pending = projectService.getPojectUserPendingPayment(project, user);
        UserDebt userDebt = new UserDebt();


        if (pending.isEmpty()){
            Optional<Payment> payment = projectService.getPojectUserDebt(project, user);

            if (payment.isEmpty()){
                userDebt.setDebt(0L);
            }else{
                userDebt.setDebt(payment.get().getAmount());
            }

            userDebt.setPaymentPendingConfirmationFromOwner(false);
        }else{
            userDebt.setDebt(0L);
            userDebt.setPaymentPendingConfirmationFromOwner(true);
        }








        return ResponseEntity.ok(userDebt);
    }

    @GetMapping
    public ResponseEntity<?> getProjects(@Valid @ModelAttribute PageForm pageForm) {
        PagedContent<Project> projects = projectService.getProjects(pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/{projectId}")
    public ResponseEntity<?> getProject(@PathVariable @Min(1) Long projectId) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        return ResponseEntity.ok(project);
    }

    @GetMapping("/{projectId}/images")
    public ResponseEntity<?> getProjectImages(@PathVariable Long projectId,
                                              @Valid @ModelAttribute PageForm pageForm) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        PagedContent<Long> images = projectService.getProjectImages(project, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        return ResponseEntity.ok(images);
    }

    @GetMapping("/{projectId}/members")
    public ResponseEntity<?> getProjectMembers(@PathVariable Long projectId,
                                               @Valid @ModelAttribute PageForm pageForm) {

        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        PagedContent<User> users = projectService.getProjectMembers(project, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<UserDTO> userDTOs = users.getContent().stream().map(UserDTO::fromUser).toList();
        PagedContent<UserDTO> toReturn = new PagedContent<>(userDTOs, users.getCurrentPage(), users.getPageSize(), users.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @GetMapping("/{projectId}/pending")
    public ResponseEntity<?> getProjectPendingMembers(@PathVariable Long projectId,
                                               @Valid @ModelAttribute PageForm pageForm) {

        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (!project.getCreatorId().equals(user.getId())) {
            throw new ForbiddenException(projectId.toString());
        }

        PagedContent<User> users = projectService.getProjectPendingMembers(project, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<UserDTO> userDTOs = users.getContent().stream().map(UserDTO::fromUser).toList();
        PagedContent<UserDTO> toReturn = new PagedContent<>(userDTOs, users.getCurrentPage(), users.getPageSize(), users.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @GetMapping("/{projectId}/rejected")
    public ResponseEntity<?> getProjectRejectedMembers(@PathVariable Long projectId,
                                               @Valid @ModelAttribute PageForm pageForm) {

        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (!project.getCreatorId().equals(user.getId())) {
            throw new ForbiddenException(projectId.toString());
        }

        PagedContent<User> users = projectService.getProjectRejectedMembers(project, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<UserDTO> userDTOs = users.getContent().stream().map(UserDTO::fromUser).toList();
        PagedContent<UserDTO> toReturn = new PagedContent<>(userDTOs, users.getCurrentPage(), users.getPageSize(), users.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @GetMapping("/{projectId}/followers")
    public ResponseEntity<?> getFollowers(@PathVariable Long projectId,
                                          @Valid @ModelAttribute PageForm pageForm) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        PagedContent<User> users = projectService.getFollowers(project, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<UserDTO> userDTOs = users.getContent().stream().map(UserDTO::fromUser).toList();
        PagedContent<UserDTO> toReturn = new PagedContent<>(userDTOs, users.getCurrentPage(), users.getPageSize(), users.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @GetMapping("/{projectId}/payments")
    public ResponseEntity<?> getPayments(@PathVariable @Min(1) Long projectId) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        return ResponseEntity.ok(projectService.getProjectPayments(project));
    }

    @GetMapping("/{projectId}/tags")
    public ResponseEntity<?> getProjectTags(@PathVariable @Min(1) Long projectId) {
        Project project = projectService.getProjectById(projectId).orElseThrow(() -> new ProjectNotFoundException(projectId.toString()));
        return ResponseEntity.ok(projectService.getProjectTags(project));
    }

    @GetMapping("/tags")
    public ResponseEntity<?> getAllTags(@Valid @ModelAttribute PageForm pageForm){
        return ResponseEntity.ok(projectService.getAllTags(pageForm.getPage(), pageForm.getSize()));
    }


    @GetMapping("/pending/{projectId}")
    public ResponseEntity<?> isPendingMember(@PathVariable Long projectId) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return ResponseEntity.ok(projectService.isProjectPendingMember(projectId, user.getId()));
    }

    @GetMapping("/following/{projectId}")
    public ResponseEntity<?> isFollowingProject(@PathVariable Long projectId) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return ResponseEntity.ok(projectService.isProjectFollower(projectId, user.getId()));
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchUsersByName(@RequestParam(name = "query") String query,
                                               @Valid @ModelAttribute PageForm pageForm) {
        return ResponseEntity.ok(projectService.searchProjects(query, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault()));
    }

}

