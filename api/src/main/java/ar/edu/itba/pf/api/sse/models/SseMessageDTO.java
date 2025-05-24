package ar.edu.itba.pf.api.sse.models;

public record SseMessageDTO(Long id, String senderId, String receiverId, String content) {
    public static SseMessageDTO fromEntity(SseMessage m) {
        return new SseMessageDTO(m.getId(), m.getSenderId(), m.getReceiverId(), m.getContent());
    }
}


