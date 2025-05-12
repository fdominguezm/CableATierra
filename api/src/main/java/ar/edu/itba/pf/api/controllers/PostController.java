package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.dtos.PostCommentDTO;
import ar.edu.itba.pf.api.dtos.PostDTO;
import ar.edu.itba.pf.api.dtos.UserDTO;
import ar.edu.itba.pf.api.exceptions.BadRequest;
import ar.edu.itba.pf.api.exceptions.ForbiddenException;
import ar.edu.itba.pf.api.exceptions.specifics.PostNotFoundException;
import ar.edu.itba.pf.api.exceptions.specifics.ProjectNotFoundException;
import ar.edu.itba.pf.api.exceptions.specifics.UserNotFoundException;
import ar.edu.itba.pf.api.forms.PageForm;
import ar.edu.itba.pf.api.forms.PostCommentForm;
import ar.edu.itba.pf.api.forms.PostFilterForm;
import ar.edu.itba.pf.api.forms.PostForm;
import ar.edu.itba.pf.api.models.*;
import ar.edu.itba.pf.api.services.interfaces.PostService;
import ar.edu.itba.pf.api.services.interfaces.ProjectService;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;
    private final ProjectService projectService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<PostDTO> createPost(@RequestBody @Valid PostForm postForm) {
        Project project = projectService.getProjectById(postForm.getProjectId()).orElseThrow(() -> new ProjectNotFoundException(postForm.getProjectId().toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (projectService.isProjectMember(project, user)) {
            Post post = postService.createPost(project, user, postForm.getTitle(), postForm.getContent());
            return ResponseEntity.ok(PostDTO.fromPost(post));
        }
        throw new ForbiddenException(postForm.getProjectId().toString());
    }

    @PostMapping("/{postId}/images")
    public ResponseEntity<?> createPostImage(@PathVariable("postId") Long postId,
                                             @RequestParam("image") MultipartFile image) throws IOException {
        Post post = postService.getById(postId).orElseThrow(() -> new PostNotFoundException(postId.toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (!post.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(postId.toString());
        }
        if (image.isEmpty()) {
            throw new BadRequest("Image is empty");
        }
        postService.saveImage(post, image.getBytes());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{postId}/comments")
    public ResponseEntity<PostCommentDTO> createPostComment(@PathVariable("postId") Long postId,
                                               @RequestBody @Valid PostCommentForm commentForm) {
        Post post = postService.getById(postId).orElseThrow(() -> new PostNotFoundException(postId.toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        PostComment comment = postService.addComment(post, user, commentForm.getContent());
        return ResponseEntity.ok(PostCommentDTO.fromComment(comment));
    }

    @PostMapping("/{postId}/likes")
    public ResponseEntity<?> likePost(@PathVariable("postId") Long postId) {
        Post post = postService.getById(postId).orElseThrow(() -> new PostNotFoundException(postId.toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        postService.likePost(post, user);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{postId}/likes")
    public ResponseEntity<?> unlikePost(@PathVariable("postId") Long postId) {
        Post post = postService.getById(postId).orElseThrow(() -> new PostNotFoundException(postId.toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        postService.unlikePost(post, user);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{postId}/save")
    public ResponseEntity<?> savePost(@PathVariable("postId") Long postId) {
        Post post = postService.getById(postId).orElseThrow(() -> new PostNotFoundException(postId.toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        postService.savePost(post, user);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{postId}/save")
    public ResponseEntity<?> unsavePost(@PathVariable("postId") Long postId) {
        Post post = postService.getById(postId).orElseThrow(() -> new PostNotFoundException(postId.toString()));
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        postService.unsavePost(post, user);
        return ResponseEntity.ok().build();
    }


    @GetMapping("/{postId}")
    public ResponseEntity<PostDTO> getPost(@PathVariable("postId") Long postId) {
        Post post = postService.getById(postId).orElseThrow(() -> new PostNotFoundException(postId.toString()));
        return ResponseEntity.ok(PostDTO.fromPost(post));
    }

    @GetMapping("/{postId}/images")
    public ResponseEntity<PagedContent<Long>> getPostImages(@PathVariable("postId") Long postId,
                                           @Valid @ModelAttribute PageForm pageForm) {
        Post post = postService.getById(postId).orElseThrow(() -> new PostNotFoundException(postId.toString()));
        PagedContent<Long> ids = postService.getPostImages(post, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        return ResponseEntity.ok(ids);
    }

    @GetMapping("/{postId}/comments")
    public ResponseEntity<PagedContent<PostCommentDTO>> getPostComments(@PathVariable("postId") Long postId,
                                             @Valid @ModelAttribute PageForm pageForm) {
        Post post = postService.getById(postId).orElseThrow(() -> new PostNotFoundException(postId.toString()));
        PagedContent<PostComment> comments = postService.getPostComments(post, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<PostCommentDTO> commentDTOs = comments.getContent().stream().map(PostCommentDTO::fromComment).toList();
        PagedContent<PostCommentDTO> toReturn = new PagedContent<>(commentDTOs, comments.getCurrentPage(), comments.getPageSize(), comments.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @GetMapping("/{postId}/likes")
    public ResponseEntity<Long> getPostLikes(@PathVariable("postId") Long postId) {
        Post post = postService.getById(postId).orElseThrow(() -> new PostNotFoundException(postId.toString()));
        return ResponseEntity.ok(postService.getPostLikes(post));
    }

    @GetMapping("/saved")
    public ResponseEntity<PagedContent<PostDTO>> getSavedPosts(@Valid @ModelAttribute PageForm pageForm) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        PagedContent<Post> posts = postService.getSavedPosts(user, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<PostDTO> postDTOs = posts.getContent().stream().map(PostDTO::fromPost).toList();
        PagedContent<PostDTO> toReturn = new PagedContent<>(postDTOs, posts.getCurrentPage(), posts.getPageSize(), posts.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @GetMapping
    public ResponseEntity<PagedContent<PostDTO>> getProjectPosts(@Valid @ModelAttribute PostFilterForm postFilterForm) {
        if (postFilterForm.getProjectId() == null) {
            throw new BadRequest("Project id is required");
        }
        Project project = projectService.getProjectById(postFilterForm.getProjectId()).orElseThrow(() -> new ProjectNotFoundException(postFilterForm.getProjectId().toString()));
        PagedContent<Post> posts = postService.getProjectPosts(project, postFilterForm.getPageOrDefault(), postFilterForm.getSizeOrDefault());
        List<PostDTO> postDTOs = posts.getContent().stream().map(PostDTO::fromPost).toList();
        PagedContent<PostDTO> toReturn = new PagedContent<>(postDTOs, posts.getCurrentPage(), posts.getPageSize(), posts.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getPostsByUser(@PathVariable("userId") Long userId, @Valid @ModelAttribute PageForm pageForm){
        Optional<User> auxUser = userService.getUserById(userId);

        if (auxUser.isEmpty()){
            throw new UserNotFoundException("User not found");
        }
        
        User user = auxUser.get();
        PagedContent<Post> posts = postService.getPostsByUser(user, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<PostDTO> postDTOs = posts.getContent().stream().map(PostDTO::fromPost).toList();
        PagedContent<PostDTO> toReturn = new PagedContent<>(postDTOs, posts.getCurrentPage(), posts.getPageSize(), posts.getTotalCount());

        return ResponseEntity.ok(toReturn);

    }


    @GetMapping("/saved/{postId}")
    public ResponseEntity<?> isSaved (@PathVariable("postId") @Min(1) Long postId) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return ResponseEntity.ok(postService.isPostSaved(postId, user.getId()));
    }

    @GetMapping("/likes/{postId}")
    public ResponseEntity<?> isLiked (@PathVariable("postId") @Min(1) Long postId) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return ResponseEntity.ok(postService.isPostLiked(postId, user.getId()));
    }


    @RequestMapping(value = "/search", method = RequestMethod.GET)
    public ResponseEntity<?> searchUsersByName(@RequestParam(name = "query") String query,
                                               @Valid @ModelAttribute PageForm pageForm) {
        PagedContent<Post> posts = postService.searchPosts(query, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<PostDTO> postDTOs = posts.getContent().stream().map(PostDTO::fromPost).toList();
        PagedContent<PostDTO> toReturn = new PagedContent<>(postDTOs, posts.getCurrentPage(), posts.getPageSize(), posts.getTotalCount());
        return ResponseEntity.ok(toReturn);
    }


}

