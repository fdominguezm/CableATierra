package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.models.Image;
import ar.edu.itba.pf.api.repositories.interfaces.ImageRepository;
import ar.edu.itba.pf.api.services.interfaces.ImageService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class ImageServiceImpl implements ImageService {

    private final ImageRepository imageRepository;

    @Override
    public Image create(byte[] bytes) {
        Image image = new Image();
        image.setImage(bytes);
        return imageRepository.save(image);
    }

    @Override
    public Optional<Image> getImage(Long imageId) {
        return imageRepository.getImage(imageId);
    }
}

