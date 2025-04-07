package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.models.Image;
import ar.edu.itba.pf.api.services.interfaces.ImageService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/images")
@Component
@Slf4j
public class ImageController {

    private final ImageService imageService;

    public ImageController(ImageService imageService) {
        this.imageService = imageService;
    }

    @GetMapping("/{imageId}")
    public Optional<Image> getImage(@PathVariable Long imageId) {
        return imageService.getImage(imageId);
    }
}

