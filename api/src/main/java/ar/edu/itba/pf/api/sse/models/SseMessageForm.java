package ar.edu.itba.pf.api.sse.models;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SseMessageForm {
    @Min(value = 1)
    private Long senderId;

    @Min(value = 1)
    private Long receiverId;

    @NotEmpty(message = "Message can't be empty")
    private String message;
}
