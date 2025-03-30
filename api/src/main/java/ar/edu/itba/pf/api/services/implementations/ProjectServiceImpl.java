package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.forms.ProjectForm;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Payment;
import ar.edu.itba.pf.api.repositories.interfaces.ProjectRepository;
import ar.edu.itba.pf.api.services.interfaces.ProjectService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;

    @Override
    public Project createProject(ProjectForm projectForm, User creator) {
        Project project = new Project();
        project.setTitle(projectForm.getTitle());
        project.setContent(projectForm.getContent());
        project.setCurrency(projectForm.getCurrency());
        project.setMinAmount(projectForm.getMinAmount());
        project.setMaxAmount(projectForm.getMaxAmount());
        project.setCreatorId(creator.getId());

        return projectRepository.save(project);
    }

    @Override
    public Optional<Project> getProjectById(Long projectId) {
        return projectRepository.getProjectById(projectId);
    }

    @Override
    public List<User> getProjectMembers(Long projectId) {
        return projectRepository.findProjectMembers(projectId);
    }

    @Override
    public List<User> getProjectFollowers(Long projectId) {
        return projectRepository.findProjectFollowers(projectId);
    }

    @Override
    public List<Payment> getProjectPayments(Long projectId) {
        return projectRepository.findProjectPayments(projectId);
    }

    @Override
    public List<Long> getProjectImages(Long projectId) {
        return projectRepository.findProjectImages(projectId);
    }
}

