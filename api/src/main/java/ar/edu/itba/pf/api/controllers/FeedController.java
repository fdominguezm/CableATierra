package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.dtos.PostDTO;
import ar.edu.itba.pf.api.exceptions.BadRequest;
import ar.edu.itba.pf.api.exceptions.specifics.ProjectNotFoundException;
import ar.edu.itba.pf.api.forms.PageForm;
import ar.edu.itba.pf.api.forms.PostFilterForm;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.Post;
import ar.edu.itba.pf.api.models.Project;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.services.interfaces.FeedService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/feed")
@RequiredArgsConstructor
public class FeedController {

    private final FeedService feedService;

    @GetMapping
    public ResponseEntity<List<PostDTO>> getFeed(@Valid @ModelAttribute PageForm pageForm) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        List<Post> posts = feedService.getFeed(user, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<PostDTO> postDTOs = posts.stream().map(PostDTO::fromPost).toList();
        return ResponseEntity.ok(postDTOs);
    }

}
