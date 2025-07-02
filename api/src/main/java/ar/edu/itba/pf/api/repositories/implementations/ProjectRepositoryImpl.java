package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.*;
import ar.edu.itba.pf.api.repositories.interfaces.ProjectRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import jakarta.persistence.TypedQuery;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.stereotype.Repository;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Repository
@SuppressWarnings({"unchecked", "all"})
public class ProjectRepositoryImpl implements ProjectRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Project save(Project project) {
        return entityManager.merge(project);
    }

    @Override
    public ProjectMember save(ProjectMember projectMember) {
        return entityManager.merge(projectMember);
    }

    @Override
    public ProjectFollower save(ProjectFollower projectFollower) {
        return entityManager.merge(projectFollower);
    }

    @Override
    public void delete(ProjectFollower projectFollower) {
        entityManager.createQuery("DELETE FROM ProjectFollower WHERE project.id = :projectId AND user.id = :userId")
            .setParameter("projectId", projectFollower.getProject().getId())
            .setParameter("userId", projectFollower.getUser().getId())
            .executeUpdate();
    }

    @Override
    public ProjectImage save(ProjectImage projectImage) {
        return entityManager.merge(projectImage);
    }
    @Modifying
    @Override
    public Payment save(Payment payment) {
        return entityManager.merge(payment);
    }

    @Override
    public ProjectTag save(ProjectTag tag) {
        return entityManager.merge(tag);
    }


    @Override
    public Optional<ProjectMember> getProjectMember(Long projectId, Long userId) {
        return entityManager.createQuery("FROM ProjectMember WHERE project.id = :projectId AND user.id = :userId", ProjectMember.class)
                .setParameter("projectId", projectId)
                .setParameter("userId", userId)
                .getResultStream().findFirst();
    }

    @Override
    public Optional<Project> getProjectById(Long projectId) {
        return entityManager.createQuery("FROM Project WHERE id = :id", Project.class)
                .setParameter("id", projectId)
                .getResultStream().findFirst();
    }

    @Override
    public Optional<String> getMercadoPagoURL(Long projectId) {
         return entityManager.createQuery("SELECT mercadoPagoUrl FROM Project WHERE id = :id", String.class)
                .setParameter("id", projectId)
                .getResultStream().findFirst();
    }

    @Override
    public PagedContent<Project> getProjects(int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM projects";
        Query countQuery = entityManager.createNativeQuery(str);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT id FROM projects";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<Project> query = entityManager.createQuery("FROM Project WHERE id IN :ids", Project.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public PagedContent<Long> getProjectImages(Project project, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM project_images WHERE project_id = :projectId";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("projectId", project.getId());
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT image_id FROM project_images WHERE project_id = :projectId";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("projectId", project.getId());
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        return new PagedContent<>(idList, page, pageSize, count);
    }

    @Override
    public PagedContent<User> getProjectMembers(Project project, ProjectMemberRole role, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM project_members WHERE project_id = :projectId AND role = :role";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("projectId", project.getId());
        countQuery.setParameter("role", role.toString());
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT user_id FROM project_members WHERE project_id = :projectId AND role = :role";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("projectId", project.getId());
        nativeQuery.setParameter("role", role.toString());
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<User> query = entityManager.createQuery("FROM User WHERE id IN :ids", User.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public PagedContent<User> getFollowers(Project project, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM project_followers WHERE project_id = :projectId";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("projectId", project.getId());
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT user_id FROM project_followers WHERE project_id = :projectId";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("projectId", project.getId());
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<User> query = entityManager.createQuery("FROM User WHERE id IN :ids", User.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public List<Tag> getProjectTags(Project project) {
        String str = "SELECT tag_id FROM project_tags WHERE project_id = :projectId";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("projectId", project.getId());

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return Collections.emptyList();

        final TypedQuery<Tag> query = entityManager.createQuery("FROM Tag WHERE id IN :ids", Tag.class)
                .setParameter("ids", idList);

        return query.getResultList();
    }

    @Override
    public PagedContent<Project> getUserMemberProjects(User user, ProjectMemberRole role, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM project_members WHERE user_id = :userId AND role = :role";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("userId", user.getId());
        countQuery.setParameter("role", role.toString());
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT project_id FROM project_members WHERE user_id = :userId AND role = :role";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("userId", user.getId());
        nativeQuery.setParameter("role", role.toString());
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<Project> query = entityManager.createQuery("FROM Project WHERE id IN :ids", Project.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public PagedContent<Project> getUserFollowerProjects(User user, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM project_followers WHERE user_id = :userId";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("userId", user.getId());
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT project_id FROM project_followers WHERE user_id = :userId";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("userId", user.getId());
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<Project> query = entityManager.createQuery("FROM Project WHERE id IN :ids", Project.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public PagedContent<Project> getUserCollaborations(User user, int page, int pageSize) {
        String str = "SELECT COUNT(Distinct project_id) FROM project_payments WHERE user_id = :userId";
        Query countQuery = entityManager.createNativeQuery(str);
        countQuery.setParameter("userId", user.getId());
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT DISTINCT project_id FROM project_payments WHERE user_id = :userId";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setParameter("userId", user.getId());
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<Project> query = entityManager.createQuery("FROM Project WHERE id IN :ids", Project.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }


    @Override
    public Long getProjectPayments(Project project) {
        String str = "SELECT SUM(amount) FROM project_payments WHERE project_id = :projectId";
        Query sumQuery = entityManager.createNativeQuery(str);
        sumQuery.setParameter("projectId", project.getId());
        Object amount = sumQuery.getSingleResult();
        if (amount == null) {
            return 0L;
        }
        return ((Number) sumQuery.getSingleResult()).longValue();
    }

    @Override
    public PagedContent<Project> searchProjects(String query, int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM projects WHERE title ILIKE '%" + query + "%' OR content ILIKE '%" + query + "%'";
        Query countQuery = entityManager.createNativeQuery(str);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT id FROM projects WHERE title ILIKE '%" + query + "%' OR content ILIKE '%" + query + "%'";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<Project> typedQuery = entityManager.createQuery("FROM Project WHERE id IN :ids", Project.class)
                .setParameter("ids", idList);

        return new PagedContent<>(typedQuery.getResultList(), page, pageSize, count);
    }


    @Override
    public Optional<ProjectFollower> findProjectFollower(Long projectId, Long userId) {
        return entityManager.createQuery(
                "FROM ProjectFollower WHERE project.id = :projectId AND user.id = :userId", ProjectFollower.class)
                .setParameter("projectId", projectId)
                .setParameter("userId", userId)
                .getResultStream().findFirst();
    }

    @Override
    public PagedContent<Tag> getAllTags(int page, int pageSize) {
        String str = "SELECT COUNT(*) FROM tags";
        Query countQuery = entityManager.createNativeQuery(str);
        int count = ((Number) countQuery.getSingleResult()).intValue();

        if (count <= 0)
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        str = "SELECT id FROM tags ";
        Query nativeQuery = entityManager.createNativeQuery(str);
        nativeQuery.setMaxResults(pageSize);
        nativeQuery.setFirstResult((page - 1) * pageSize);

        final List<Long> idList = ((List<Long>) nativeQuery.getResultList())
                .stream()
                .toList();

        if (idList.isEmpty())
            return new PagedContent<>(Collections.emptyList(), page, pageSize, count);

        final TypedQuery<Tag> query = entityManager.createQuery("FROM Tag WHERE id IN :ids", Tag.class)
                .setParameter("ids", idList);

        return new PagedContent<>(query.getResultList(), page, pageSize, count);
    }

    @Override
    public List<Payment> getProjectPaymentsData(Project project){

        String jpql = "FROM Payment WHERE project.id = :projectId";
        TypedQuery<Payment> query = entityManager.createQuery(jpql, Payment.class);
        query.setParameter("projectId", project.getId());

        return query.getResultList();
    }

    @Override
    public Optional<Payment> getPojectUserDebt(Project project, User user) {
        String jpql = "FROM Payment WHERE project.id = :projectId AND user.id = :userId AND userPaymentStatus != :statusConfirmed";

        TypedQuery<Payment> query = entityManager.createQuery(jpql, Payment.class);
        query.setParameter("projectId", project.getId());
        query.setParameter("userId", user.getId());
        query.setParameter("statusConfirmed", PaymentStatus.CONFIRMED);

        return query.getResultStream().findFirst();
    }

    @Override
    public Optional<Payment> getPojectUserPendingPayment(Project project, User user) {
        String jpql = "FROM Payment WHERE project.id = :projectId AND user.id = :userId AND userPaymentStatus = :statusConfirmed AND ownerPaymentStatus != :statusConfirmed ";

        TypedQuery<Payment> query = entityManager.createQuery(jpql, Payment.class);
        query.setParameter("projectId", project.getId());
        query.setParameter("userId", user.getId());
        query.setParameter("statusConfirmed", PaymentStatus.CONFIRMED);

        return query.getResultStream().findFirst();
    }
}
