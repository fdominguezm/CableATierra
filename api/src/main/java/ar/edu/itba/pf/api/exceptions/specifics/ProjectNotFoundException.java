package ar.edu.itba.pf.api.exceptions.specifics;

import ar.edu.itba.pf.api.exceptions.NotFoundException;

public class ProjectNotFoundException extends NotFoundException {
    public ProjectNotFoundException(String message) {
        super(message);
    }
}
