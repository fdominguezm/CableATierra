package ar.edu.itba.pf.api.models;

import java.util.List;

public class Project {
    Long id;
    String title;
    String content;
    String currency;
    Double minAmount;
    Double maxAmount;
    Image titleImage;
    User creator;
    List<User> members;
    List<Image> images;
    List<User> followers;
    List<Payment> payments;
}
