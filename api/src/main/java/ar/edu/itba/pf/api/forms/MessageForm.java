package ar.edu.itba.pf.api.forms;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDateTime;

@Getter
@Setter
public class MessageForm {
    @Min(value = 1)
    private Long senderId;

    @Min(value = 1)
    private Long receiverId;

    @NotEmpty(message = "Message can't be empty")
    private String message;
}
