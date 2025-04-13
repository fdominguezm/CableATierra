package ar.edu.itba.pf.api.dtos;

import ar.edu.itba.pf.api.models.PostComment;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class PostCommentDTO {
    private Long id;
    private Long postId;
    private Long userId;
    private String content;
    private LocalDateTime timestamp;

    public static PostCommentDTO fromComment(PostComment comment) {
        PostCommentDTO dto = new PostCommentDTO();
        dto.id = comment.getId();
        dto.postId = comment.getPost().getId();
        dto.userId = comment.getUser().getId();
        dto.content = comment.getContent();
        dto.timestamp = comment.getTimestamp();
        return dto;
    }
}
