package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.models.Post;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.repositories.interfaces.FeedRepository;
import ar.edu.itba.pf.api.services.interfaces.FeedService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class FeedServiceImpl implements FeedService {

    private final FeedRepository feedRepository;

    @Override
    public List<Post> getFeed(User user, int page, int pageSize) {
        return feedRepository.getFeed(user, page, pageSize);
    }
}
