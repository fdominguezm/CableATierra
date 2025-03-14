package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.Image;
import ar.edu.itba.pf.api.repositories.interfaces.ImageRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class ImageRepositoryImpl implements ImageRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Optional<Image> getImage(Long imageId) {
        return Optional.ofNullable(entityManager.find(Image.class, imageId));
    }

    @Override
    public List<Image> getImageList(List<Long> imageIds) {
        return entityManager.createQuery("SELECT i FROM Image i WHERE i.id IN :imageIds", Image.class)
                .setParameter("imageIds", imageIds)
                .getResultList();
    }
}
