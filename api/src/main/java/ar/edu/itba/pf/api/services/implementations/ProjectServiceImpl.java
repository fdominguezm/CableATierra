package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Payment;
import ar.edu.itba.pf.api.repositories.interfaces.ProjectRepository;
import ar.edu.itba.pf.api.services.interfaces.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;

    @Autowired
    public ProjectServiceImpl(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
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

