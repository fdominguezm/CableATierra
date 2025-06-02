
export interface Message {
    senderId: number;
    receiverId: number
    content: string;
    timestamp: Date;
}

export interface SseMessage {
    id: number;
    senderId: number;
    receiverId: number
    content: string;
    timestamp: Date;
    read: boolean;
}