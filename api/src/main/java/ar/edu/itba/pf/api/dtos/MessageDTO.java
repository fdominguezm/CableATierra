package ar.edu.itba.pf.api.dtos;

import ar.edu.itba.pf.api.models.Message;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class MessageDTO {
    Long id;
    Long senderId;
    Long receiverId;
    String content;
    LocalDateTime timestamp;

    public static MessageDTO from(Message message) {
        MessageDTO dto = new MessageDTO();
        dto.id = message.getId();
        dto.senderId = message.getSender().getId();
        dto.receiverId = message.getReceiver().getId();
        dto.content = message.getContent();
        dto.timestamp = message.getTimestamp();
        return dto;
    }
}
