package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.Payment;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.repositories.interfaces.ProjectRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class ProjectRepositoryImpl implements ProjectRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Project save(Project project) {
        return entityManager.merge(project);
    }

    @Override
    public Optional<Project> getProjectById(Long projectId) {
        return entityManager.createQuery("FROM Project WHERE id = :id", Project.class)
                .setParameter("id", projectId)
                .getResultStream().findFirst();
    }

    @Override
    public List<User> findProjectMembers(Long projectId) {
        return entityManager.createQuery("SELECT u FROM User u WHERE u.id IN (SELECT pm.user_id FROM project_members pm WHERE pm.project_id = :projectId)", User.class)
                .setParameter("projectId", projectId)
                .getResultList();
    }

    @Override
    public List<User> findProjectFollowers(Long projectId) {
        return entityManager.createQuery("SELECT u FROM User u WHERE u.id IN (SELECT pf.user_id FROM project_followers pf WHERE pf.project_id = :projectId)", User.class)
                .setParameter("projectId", projectId)
                .getResultList();
    }

    @Override
    public List<Payment> findProjectPayments(Long projectId) {
        return entityManager.createQuery("SELECT py FROM Payment py WHERE py.projectId = :projectId", Payment.class)
                .setParameter("projectId", projectId)
                .getResultList();
    }

    @Override
    public List<Long> findProjectImages(Long projectId) {
        return entityManager.createQuery("SELECT pi.image_id FROM project_images pi WHERE pi.project_id = :projectId", Long.class)
                .setParameter("projectId", projectId)
                .getResultList();
    }
}
