package ar.edu.itba.pf.api.services.interfaces;


import ar.edu.itba.pf.api.models.*;

import java.util.Optional;

public interface PostService {

    // Modifiers
    Post createPost(Project project, User user, String title, String content);
    void saveImage(Post post, byte[] image);
    PostComment addComment(Post post, User user, String content);
    void likePost(Post post, User user);
    void savePost(Post post, User user);
    void unlikePost(Post post, User user);
    void unsavePost(Post post, User user);


    // Getters
    Optional<Post> getById(long postId);
    PagedContent<Long> getPostImages(Post post, int page, int pageSize);
    PagedContent<PostComment> getPostComments(Post post, int page, int pageSize);
    Long getPostLikes(Post post);
    PagedContent<Post> getSavedPosts(User user, int page, int pageSize);
    PagedContent<Post> getProjectPosts(Project project, int page, int pageSize);
    PagedContent<Post> getPostsByUser(User user, int page, int pageSize);

    PagedContent<Post> searchPosts(String query, int page, int pageSize);

    // Checkers
    boolean isPostLiked(Long postId, Long userId);
    boolean isPostSaved(Long postId, Long userId);
}

