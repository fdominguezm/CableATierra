import PagedContent from "src/models/PagedContent";
import Post from "src/models/Post";
import { useApi } from "src/services/useApi";
import getPaging from "src/services/utils";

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

    const getProjectPosts = async (projectId: number, page?: number, pageSize?: number): Promise<PagedContent<Post>> => {
        return (await api.get("/posts?projectId=" + projectId + getPaging(false, page, pageSize))).data
    }

    const getPostImages = async (id: number, page?: number, pageSize?: number): Promise<PagedContent<number>> => {
        return (await api.get("/posts/" + id + "/images" + getPaging(true, page, pageSize))).data
    }

    return {
        createPost,
        uploadPostImages,
        getProjectPosts,
        getPostImages
    }
}