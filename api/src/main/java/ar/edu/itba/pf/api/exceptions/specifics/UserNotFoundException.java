package ar.edu.itba.pf.api.exceptions.specifics;

import ar.edu.itba.pf.api.exceptions.NotFoundException;

public class UserNotFoundException extends NotFoundException {
    public UserNotFoundException(String message) {
        super(message);
    }
}
