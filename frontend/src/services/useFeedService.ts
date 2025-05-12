import Post from "src/models/Post";
import { useApi } from "./useApi";
import getPaging from "./utils";


export function useFeedService() {

    const api = useApi();

    const getFeed = async (page?: number, pageSize?: number): Promise<Post[]> => {
        return (await api.get("/feed" + getPaging(true, page, pageSize))).data
    }

    return {
        getFeed
    }

}