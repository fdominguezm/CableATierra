package ar.edu.itba.pf.api.services.implementations;


import ar.edu.itba.pf.api.models.Comment;
import ar.edu.itba.pf.api.repositories.interfaces.PostRepository;
import ar.edu.itba.pf.api.services.interfaces.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PostServiceImpl implements PostService {

    private final PostRepository postRepository;

    @Autowired
    public PostServiceImpl(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    @Override
    public List<Long> getPostImages(Long postId) {
        return postRepository.findPostImages(postId);
    }

    @Override
    public List<Comment> getPostComments(Long postId) {
        return postRepository.findPostComments(postId);
    }

    @Override
    public Long getPostLikes(Long postId) {
        return postRepository.getLikes(postId);
    }
}

