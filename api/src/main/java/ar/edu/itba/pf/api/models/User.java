package ar.edu.itba.pf.api.models;

import java.util.List;

public class User {
    Long id;
    String name;
    String email;
    String password;
    Image profileImage;
    List<User> following;
    List<User> followers;
    List<Post> savedPosts;
    List<Project> myProjects;
    List<Project> myCollaborations;
}
