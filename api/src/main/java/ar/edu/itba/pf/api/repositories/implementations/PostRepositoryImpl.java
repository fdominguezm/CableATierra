package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.Comment;
import ar.edu.itba.pf.api.repositories.interfaces.PostRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class PostRepositoryImpl implements PostRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public List<Long> findPostImages(Long postId) {
        return entityManager.createQuery("SELECT pi.image_id FROM post_images pi WHERE pi.post_id = :postId", Long.class)
                .setParameter("postId", postId)
                .getResultList();
    }

    @Override
    public List<Comment> findPostComments(Long postId) {
        return entityManager.createQuery("SELECT c FROM Comment c WHERE c.postId = :postId", Comment.class)
                .setParameter("postId", postId)
                .getResultList();
    }

    @Override
    public Long getLikes(Long postId) {
        return entityManager.createQuery("SELECT COUNT(pl) FROM post_likes pl WHERE pl.post_id = :postId", Long.class)
                .setParameter("postId", postId)
                .getSingleResult();
    }
}
