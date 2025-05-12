package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.Post;
import ar.edu.itba.pf.api.models.User;

import java.util.List;

public interface FeedRepository {
    List<Post> getFeed(User user, int page, int pageSize);
}
