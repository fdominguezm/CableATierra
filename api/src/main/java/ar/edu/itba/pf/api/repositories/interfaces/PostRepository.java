package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.*;

import java.util.Optional;

public interface PostRepository{

    // Modifiers
    Post save(Post post);
    PostImage save(PostImage postImage);
    PostComment save(PostComment postComment);
    PostLike save(PostLike postLike);
    SavedPost save(SavedPost savedPost);
    void delete(PostLike postLike);
    void delete(SavedPost savedPost);

    // Getters
    Optional<Post> getById(long postId);
    PagedContent<Long> getPostImages(Post post, int page, int pageSize);
    PagedContent<PostComment> getPostComments(Post post, int page, int pageSize);
    Long getPostLikes(Post post);
    PagedContent<Post> getSavedPosts(User user, int page, int pageSize);
    PagedContent<Post> getProjectPosts(Project project, int page, int pageSize);
    PagedContent<Post> getPostsByUser(User user, int page, int pageSize);

    PagedContent<Post> searchPosts(String query, int page, int pageSize);

    Optional<SavedPost> findSavedPost(Long postId, Long userId);
    Optional<PostLike> findPostLike(Long postId, Long userId);
}
