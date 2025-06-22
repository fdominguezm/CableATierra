import { Message } from "src/models/Message";
import PagedContent from "../models/PagedContent";
import { useApi } from "./useApi";
import getPaging from "./utils";
import ChatSummary from "src/models/Chat";

export interface MessageForm {
    senderId: number;
    receiverId: number;
    content: string;
}

// export interface PageForm {
//     page: number;
//     size: number;
// }

export function useMessageService() {

    const api = useApi();

    const getChats = async (page?: number, pageSize?: number): Promise<PagedContent<ChatSummary>> => {
        return (await api.get("/messages/chats" + getPaging(true, page, pageSize))).data
    }

    const getMessages = async (participantId: number, lastMessage?: number): Promise<Message[]> => {
        if (typeof lastMessage !== 'undefined') {
            return (await api.get(`/messages/${participantId}?last=${lastMessage}`)).data
        } else {
            return (await api.get(`/messages/${participantId}`)).data
        }
    }

    // const sendMessage = async (form: MessageForm): Promise<void> => {
    //     await api.post("/sse/send", {
    //         senderId: form.senderId,
    //         receiverId: form.receiverId,
    //         message: form.content
    //     })
    // }

    // const getLastChats = async (userId: number, page?: number, pageSize?: number): Promise<PagedContent<ChatSummary>> => {
    //     return (await api.get("/sse/chats/" + userId + getPaging(true, page, pageSize))).data
    // }




    // const createMessage = async (form: MessageForm): Promise<void> => {
    //     await api.post("/messages/chat", {
    //         senderId: form.senderId,
    //         receiverId: form.receiverId,
    //         message: form.content
    //     })
    // }

    // const getChat = async (senderId: number, page?: number, pageSize?: number): Promise<PagedContent<Message>> => {
    //     const response = await api.get("/messages/" + senderId + getPaging(true, page, pageSize));

    //     return response.data;
    // }

    // const getUsersThatChatted = async (page?: number, pageSize?: number): Promise<PagedContent<User>> => {
    //     const response = await api.get("/messages" + getPaging(true, page, pageSize));

    //     return response.data;
    // }

    return {
        getChats,
        getMessages,
        // sendMessage,
        // getLastChats,
        // createMessage,
        // getChat,
        // getUsersThatChatted
    }
}