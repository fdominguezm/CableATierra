package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.*;
import ar.edu.itba.pf.api.repositories.interfaces.ProjectRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import jakarta.persistence.TypedQuery;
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
    public ProjectImage save(ProjectImage projectImage) {
        return entityManager.merge(projectImage);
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

//    @Override
//    public void addMemberToProject(Project project, User member) {
//        Optional<ProjectMember> aux = entityManager.createQuery(
//                "FROM ProjectMember WHERE project.id = :projectId AND user.id = :userId", ProjectMember.class)
//                .setParameter("projectId", project.getId())
//                .setParameter("userId", member.getId())
//                .getResultStream().findFirst();
//
//        if (aux.isEmpty()) {
//            ProjectMember projectMember = new ProjectMember();
//            projectMember.setProject(project);
//            projectMember.setUser(member);
//            projectMember.setRole(ProjectMemberRole.PENDING);
//            entityManager.merge(projectMember);
//        }
//    }
//
//    @Override
//    public boolean updateProjectMember(Long projectId, Long userId, ProjectMemberRole role) {
//        Optional<ProjectMember> projectMember = entityManager.createQuery(
//                "FROM ProjectMember WHERE project.id = :projectId AND user.id = :userId", ProjectMember.class)
//                .setParameter("projectId", projectId)
//                .setParameter("userId", userId)
//                .getResultStream().findFirst();
//
//        if (projectMember.isEmpty() || projectMember.get().getRole() != ProjectMemberRole.PENDING) {
//            return false;
//        }
//
//        projectMember.get().setRole(role);
//        entityManager.merge(projectMember.get());
//        return true;
//    }
//
//    @Override
//    public void followProject(Project project, User user) {
//        Optional<ProjectFollower> aux = entityManager.createQuery(
//                        "FROM ProjectFollower WHERE project.id = :projectId AND user.id = :userId", ProjectFollower.class)
//                .setParameter("projectId", project.getId())
//                .setParameter("userId", user.getId())
//                .getResultStream().findFirst();
//
//        if (aux.isEmpty()) {
//            ProjectFollower projectFollower = new ProjectFollower();
//            projectFollower.setProject(project);
//            projectFollower.setUser(user);
//            entityManager.merge(projectFollower);
//        }
//    }
//
//    @Override
//    public void saveProjectImage(ProjectImage projectImage) {
//        entityManager.merge(projectImage);
//    }
}
