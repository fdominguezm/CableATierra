package ar.edu.itba.pf.api.sse.models;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@AllArgsConstructor
public class SseChat {
    Long participantId;
    SseMessage message;
}
