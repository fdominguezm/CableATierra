package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.Comment;
import java.util.List;

public interface PostService {
    List<Long> getPostImages(Long postId);
    List<Comment> getPostComments(Long postId);
    Long getPostLikes(Long postId);
}

