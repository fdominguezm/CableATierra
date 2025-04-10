package ar.edu.itba.pf.api.exceptions.specifics;

public class PostNotFoundException extends RuntimeException {
    public PostNotFoundException(String message) {
        super(message);
    }
}
