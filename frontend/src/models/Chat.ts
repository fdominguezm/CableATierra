import Message from "./Message";

export default interface Chat {
    messages: Message[];
    receiverName: string;
}