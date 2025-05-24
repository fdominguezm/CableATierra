export interface SseMessageDTO {
  id: number;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date
}