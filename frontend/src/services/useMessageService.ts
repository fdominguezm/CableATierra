import Message from "../models/Message";
import PagedContent from "../models/PagedContent";
import User from "../models/User";
import { useApi } from "./useApi";
import getPaging from "./utils";

export interface MessageForm {
    senderId: number;
    receiverId: number;
    content: string;
}

export interface PageForm{
    page: number;
    size: number;
}

export function useMessageService() {

    const api = useApi();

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
        createMessage,
        getChat,
        getUsersThatChatted
    }
}