import { SseMessage } from "src/models/Message";

export default interface ChatSummary {
    participantId: number;
    message: SseMessage;
}