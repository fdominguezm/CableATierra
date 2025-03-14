package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.Comment;

import java.util.List;

public interface PostRepository{
    List<Long> findPostImages(Long postId);

    List<Comment> findPostComments(Long postId);
    Long getLikes(Long postId);
}
