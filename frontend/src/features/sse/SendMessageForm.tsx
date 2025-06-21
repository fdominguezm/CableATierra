import { useState } from "react";
import { useMessageService } from "src/services/useMessageService";

interface SseMessageProps {
    userId: number | null;
}

export default function SendMessageForm({ userId }: SseMessageProps) {
    const [senderId, setSenderId] = useState(userId?.toString() || "");
    const [receiverId, setReceiverId] = useState("");
    const [content, setContent] = useState("");

    const messageService = useMessageService()

    const sendMessage = async () => {
        if (!senderId || !receiverId || !content) return;
        try {
            messageService.sendMessage({
                senderId: Number(senderId),
                receiverId: Number(receiverId),
                content
            })
            setContent("");
        } catch (error) {
            console.error("Failed to send message", error);
        }
    };



    return (
        <div>
            <h3>Send Message</h3>
            <input
                type="text"
                placeholder="Sender ID"
                value={senderId}
                onChange={(e) => setSenderId(e.target.value)}
            />
            <input
                type="text"
                placeholder="Receiver ID"
                value={receiverId}
                onChange={(e) => setReceiverId(e.target.value)}
            />
            <input
                type="text"
                placeholder="Message"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
            <button onClick={sendMessage}>Send</button>
        </div>
    )
}
