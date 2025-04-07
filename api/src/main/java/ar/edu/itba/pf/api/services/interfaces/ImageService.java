package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.Image;
import java.util.List;
import java.util.Optional;

public interface ImageService {
    Image create (byte[] bytes);
    Optional<Image> getImage(Long imageId);
}

