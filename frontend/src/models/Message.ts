
export interface Message {
    id: number;
    senderId: number;
    receiverId: number
    content: string;
    timestamp: Date;
}

//TODO: Eliminate
// export interface SseMessage {
//     id: number;
//     senderId: number;
//     receiverId: number
//     content: string;
//     timestamp: Date;
//     read: boolean;
// }