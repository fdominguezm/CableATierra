package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.Post;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.repositories.interfaces.UserRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class UserRepositoryImpl implements UserRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public User save(User user) {
        return entityManager.merge(user);
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return entityManager.createQuery("SELECT u FROM User u WHERE u.email = :email", User.class)
                .setParameter("email", email)
                .getResultStream().findFirst();
    }

    @Override
    public List<User> findByNameContaining(String name) {
        return entityManager.createQuery("SELECT u FROM User u WHERE u.name LIKE :name", User.class)
                .setParameter("name", "%" + name + "%")
                .getResultList();
    }

    @Override
    public boolean existsByEmail(String email) {
        Long count = entityManager.createQuery("SELECT COUNT(u) FROM User u WHERE u.email = :email", Long.class)
                .setParameter("email", email)
                .getSingleResult();
        return count > 0;
    }

    @Override
    public List<User> findFollowers(Long userId) {
        return entityManager.createQuery("SELECT u FROM User u WHERE u.id IN (SELECT f.user_id FROM followers f WHERE f.following_user_id = :userId)", User.class)
                .setParameter("userId", userId)
                .getResultList();
    }

    @Override
    public List<User> findFollowing(Long userId) {
        return entityManager.createQuery("SELECT u FROM User u WHERE u.id IN (SELECT f.following_user_id FROM followers f WHERE f.user_id = :userId)", User.class)
                .setParameter("userId", userId)
                .getResultList();
    }

    @Override
    public List<Post> findSavedPosts(Long userId) {
        return entityManager.createQuery("SELECT p FROM Post p WHERE p.id IN (SELECT s.post_id FROM saved_posts s WHERE s.user_id = :userId)", Post.class)
                .setParameter("userId", userId)
                .getResultList();
    }

    @Override
    public List<Project> findProjects(Long userId) {
        return entityManager.createQuery("SELECT p FROM Project p WHERE p.id IN (SELECT pm.project_id FROM project_members pm WHERE pm.user_id = :userId)", Project.class)
                .setParameter("userId", userId)
                .getResultList();
    }

    @Override
    public List<Project> findCollaborations(Long userId) {
        return entityManager.createQuery("SELECT p FROM Project p WHERE p.id IN (SELECT pp.project_id FROM project_payments pp WHERE pp.user_id = :userId)", Project.class)
                .setParameter("userId", userId)
                .getResultList();
    }
}
