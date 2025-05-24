import { useState } from "react";
import axios from "axios";

interface SseMessageProps {
    userId: string;
}

export default function SendMessageForm({ userId }: SseMessageProps) {
    const [senderId, setSenderId] = useState("");
    const [content, setContent] = useState("");

    const sendMessage = async () => {
        if (!senderId || !content) return;
        try {
            await axios.post("http://localhost:8080/api/sse/send", {
                senderId,
                receiverId: userId,
                content,
            });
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
                placeholder="Message"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
            <button onClick={sendMessage}>Send</button>
        </div>
    )
}
