import { Message, SseMessage } from "src/models/Message";
import PagedContent from "../models/PagedContent";
import User from "../models/User";
import { useApi } from "./useApi";
import getPaging from "./utils";
import ChatSummary from "src/models/Chat";

export interface MessageForm {
    senderId: number;
    receiverId: number;
    content: string;
}

export interface PageForm {
    page: number;
    size: number;
}

export function useMessageService() {

    const api = useApi();

    const sendMessage = async (form: MessageForm): Promise<void> => {
        await api.post("/sse/send", {
            senderId: form.senderId,
            receiverId: form.receiverId,
            message: form.content
        })
    }

    const getLastChats = async (userId: number, page?: number, pageSize?: number): Promise<PagedContent<ChatSummary>> => {
        return (await api.get("/sse/chats/" + userId + getPaging(true, page, pageSize))).data
    }

    const getMessages = async (senderId: number, receiverId: number, page?: number, pageSize?: number): Promise<PagedContent<SseMessage>> => {
        return (await api.get(`/sse/messages?senderId=${senderId}&receiverId=${receiverId}` + getPaging(false, page, pageSize))).data
    }


    const createMessage = async (form: MessageForm): Promise<void> => {
        await api.post("/messages/chat", {
            senderId: form.senderId,
            receiverId: form.receiverId,
            message: form.content
        })
    }

    const getChat = async (senderId: number, page?: number, pageSize?: number): Promise<PagedContent<Message>> => {
        const response = await api.get("/messages/" + senderId + getPaging(true, page, pageSize));

        return response.data;
    }

    const getUsersThatChatted = async (page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        const response = await api.get("/messages" + getPaging(true, page, pageSize));

        return response.data;
    }

    return {
        sendMessage,
        getLastChats,
        getMessages,
        createMessage,
        getChat,
        getUsersThatChatted
    }
}