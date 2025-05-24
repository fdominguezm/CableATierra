import { useEffect, useState } from "react";
import { SseMessageDTO } from "src/features/sse/SseMessageDto";

interface SseMessageViewerProps {
    userId: string;
}

export default function MessageViewer({ userId }: SseMessageViewerProps) {
    const [messages, setMessages] = useState<SseMessageDTO[]>([]);

    useEffect(() => {
        const es = new EventSource(`http://localhost:8080/api/sse/subscribe?userId=${userId}`);
        es.onopen = () => console.log(">>> Connection opened!");
        es.onerror = (e) => {
            console.log("ERROR!", e);
            es.close();
        }
        es.addEventListener("new-message", (event: MessageEvent) => {
            const message = JSON.parse(event.data) as SseMessageDTO
            setMessages((prev) => [...prev, message]);
            console.log(">>>", message);
        });
        return () => es.close();
    }, []);

    return (
        <div>
            <h2>Messages for {userId}</h2>
            <ul>
                {messages.map((msg, idx) => (
                    <li key={idx}>{msg.content}</li>
                ))}
            </ul>
        </div>
    );
}
