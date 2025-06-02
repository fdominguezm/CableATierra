package ar.edu.itba.pf.api.exceptions.specifics;

import ar.edu.itba.pf.api.exceptions.NotFoundException;

public class NotificationNotFoundException extends NotFoundException {
    public NotificationNotFoundException(String message) {
        super(message);
    }
}
