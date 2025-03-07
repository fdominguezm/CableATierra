package ar.edu.itba.pf.api.models;

import java.time.LocalDateTime;

public class Message {
    Long id;
    User sender;
    User receiver;
    String content;
    LocalDateTime timestamp;
}
