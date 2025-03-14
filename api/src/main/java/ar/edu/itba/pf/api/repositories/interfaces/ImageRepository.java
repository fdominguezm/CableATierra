package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.Image;

import java.util.List;
import java.util.Optional;

public interface ImageRepository {
    Optional<Image> getImage(Long imageId);
    List<Image> getImageList(List<Long> imageId);
}
