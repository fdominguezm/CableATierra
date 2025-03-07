package ar.edu.itba.pf.api.models;

import java.util.List;

public class Post {
    Long id;
    Project project;
    User creator;
    String title;
    String content;
    List<Image> images;
    List<Comment> comments;
    Long likes;
}
