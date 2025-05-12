package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.Post;
import ar.edu.itba.pf.api.models.User;

import java.util.List;

public interface FeedService {

    List<Post> getFeed(User user, int page, int pageSize);
}
