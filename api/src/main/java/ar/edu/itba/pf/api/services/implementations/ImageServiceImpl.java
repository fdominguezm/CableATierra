package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.models.Image;
import ar.edu.itba.pf.api.repositories.interfaces.ImageRepository;
import ar.edu.itba.pf.api.services.interfaces.ImageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ImageServiceImpl implements ImageService {

    private final ImageRepository imageRepository;

    @Autowired
    public ImageServiceImpl(ImageRepository imageRepository) {
        this.imageRepository = imageRepository;
    }

    @Override
    public Optional<Image> getImage(Long imageId) {
        return imageRepository.getImage(imageId);
    }

    @Override
    public List<Image> getImages(List<Long> imageIds) {
        return imageRepository.getImageList(imageIds);
    }
}

