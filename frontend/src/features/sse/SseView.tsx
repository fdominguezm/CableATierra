import MessageViewer from 'src/features/sse/MessageViewer';
import SendMessageForm from 'src/features/sse/SendMessageForm';

export default function SseView() {
    const userId = "1";

    return (
        <div>
            <h1>Messaging App</h1>
            <SendMessageForm userId={userId} />
            <MessageViewer userId={userId} />
        </div>
    );
}




