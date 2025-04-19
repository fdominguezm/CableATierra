package ar.edu.itba.pf.api.exceptions.specifics;

import ar.edu.itba.pf.api.exceptions.NotFoundException;

public class PostNotFoundException extends NotFoundException {
    public PostNotFoundException(String message) {
        super(message);
    }
}
