import Post from "src/models/Post";
import { useApi } from "src/services/useApi";

export function usePostService() {

    const api = useApi();

    const createPost = async (projectId: number, title: string, content: string): Promise<Post> => {
        const response = await api.post("/posts", {
            projectId: projectId,
            title: title,
            content: content
        })
        return response.data
    }

    const uploadPostImages = async (postId: number, image: File): Promise<void> => {
        const formData = new FormData();
        formData.append("image", image);

        await api.post(`/posts/${postId}/images`, formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
    };

    return {
        createPost,
        uploadPostImages
    }
}