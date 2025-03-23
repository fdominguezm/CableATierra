package ar.edu.itba.pf.api.exceptions;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
public class ErrorResponse {

    private int status;
    private String message;
    private String details;
    private LocalDateTime timestamp;
    private List<FieldError> fieldErrors; // New field for validation errors

    public ErrorResponse(int status, String message, String details) {
        this.status = status;
        this.message = message;
        this.details = details;
        this.timestamp = LocalDateTime.now();
    }

    public ErrorResponse(int status, String message, String details, List<FieldError> fieldErrors) {
        this.status = status;
        this.message = message;
        this.details = details;
        this.timestamp = LocalDateTime.now();
        this.fieldErrors = fieldErrors;
    }

    @Getter
    @Setter
    public static class FieldError {
        private String field;
        private String error;

        public FieldError(String field, String error) {
            this.field = field;
            this.error = error;
        }
    }
}

