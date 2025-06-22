import { Message } from "src/models/Message";
import User from "src/models/User";

export default interface ChatSummary {
    participant: User;
    message: Message;
}