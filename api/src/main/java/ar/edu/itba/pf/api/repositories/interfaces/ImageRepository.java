package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.Image;

import java.util.List;
import java.util.Optional;

public interface ImageRepository {
    Image save(Image image);
    Optional<Image> getImage(Long imageId);
}
