package ar.edu.itba.pf.api.exceptions.specifics;

import ar.edu.itba.pf.api.exceptions.NotFoundException;

public class MessageNotFoundException extends NotFoundException {
    public MessageNotFoundException(String message) {
        super(message);
    }
}