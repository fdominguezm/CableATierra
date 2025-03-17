package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.models.Comment;
import ar.edu.itba.pf.api.services.interfaces.PostService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/posts")
@Component
@Slf4j
public class PostController {

    private final PostService postService;

    public PostController(PostService postService) {
        this.postService = postService;
    }

    @GetMapping("/{postId}/images")
    public List<Long> getPostImages(@PathVariable Long postId) {
        return postService.getPostImages(postId);
    }

    @GetMapping("/{postId}/comments")
    public List<Comment> getPostComments(@PathVariable Long postId) {
        return postService.getPostComments(postId);
    }

    @GetMapping("/{postId}/likes")
    public Long getPostLikes(@PathVariable Long postId) {
        return postService.getPostLikes(postId);
    }
}

