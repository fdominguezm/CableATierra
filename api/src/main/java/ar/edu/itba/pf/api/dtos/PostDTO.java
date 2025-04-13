package ar.edu.itba.pf.api.dtos;

import ar.edu.itba.pf.api.models.Post;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class PostDTO {
    private Long id;
    private Long projectId;
    private String projectTitle;
    private Long userId;
    private String title;
    private String content;
    private LocalDateTime timestamp;

    public static PostDTO fromPost(Post post) {
        PostDTO postDTO = new PostDTO();
        postDTO.id = post.getId();
        postDTO.projectId = post.getProject().getId();
        postDTO.projectTitle = post.getProject().getTitle();
        postDTO.userId = post.getUser().getId();
        postDTO.title = post.getTitle();
        postDTO.content = post.getContent();
        postDTO.timestamp = post.getTimestamp();
        return postDTO;
    }

}
