import User from "src/models/User";

export default interface PostComment {
    id: number;
    postId: number;
    user: User;
    content: string;
    timestamp: Date;
}