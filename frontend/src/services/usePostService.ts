import PagedContent from "src/models/PagedContent";
import Post from "src/models/Post";
import PostComment from "src/models/PostComment";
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

    const getPostLikes = async (postId: number): Promise<number> => {
        return (await api.get("/posts/" + postId + "/likes")).data
    }

    const getSavedPosts = async (page?: number, pageSize?: number): Promise<PagedContent<Post>> => {
        return (await api.get("/posts/saved" + getPaging(true, page, pageSize))).data
    }

    const getPostsByUser = async (userId: number, page?: number, pageSize?: number): Promise<PagedContent<Post>> => {
        return (await api.get("/posts/user/" + userId + getPaging(true, page, pageSize))).data
    }



    const savePost = async (postId: number): Promise<void> => {
        await api.post("/posts/" + postId + "/save")
    }

    const likePost = async (postId: number): Promise<void> => {
        await api.post("/posts/" + postId + "/likes")
    }

    const unsavePost = async (postId: number): Promise<void> => {
        await api.delete("/posts/" + postId + "/save")
    }

    const unlikePost = async (postId: number): Promise<void> => {
        await api.delete("/posts/" + postId + "/likes")
    }


    const isSaved = async (postId: number): Promise<boolean> => {
        return (await api.get("/posts/saved/" + postId)).data
    }

    const isLiked = async (postId: number): Promise<boolean> => {
        return (await api.get("/posts/likes/" + postId)).data
    }


    const createPostComment = async (postId: number, content: string): Promise<PostComment> => {
        const response = await api.post("/posts/" + postId + "/comments", {
            content: content
        })
        return response.data
    }

    const getPostComments = async (postId: number, page?: number, pageSize?: number): Promise<PagedContent<PostComment>> => {
        return (await api.get("/posts/" + postId + "/comments" + getPaging(true, page, pageSize))).data
    }

    const searchPosts = async (query: string, page?: number, pageSize?: number): Promise<PagedContent<Post>> => {
        return (await api.get("/posts/search?query=" + query + getPaging(false, page, pageSize))).data
    }

    return {
        createPost,
        uploadPostImages,
        getProjectPosts,
        getPostImages,
        getPostLikes,
        getSavedPosts,
        getPostsByUser,

        savePost,
        likePost,
        unsavePost,
        unlikePost,

        isSaved,
        isLiked,

        createPostComment,
        getPostComments,

        searchPosts
    }
}