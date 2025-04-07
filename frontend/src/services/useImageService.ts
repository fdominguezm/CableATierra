import Image from "../models/Image";
import { useApi } from "./useApi";

export function useImageService() {

    const api = useApi();

    const getImage = async (id: number): Promise<Image> => {
        return (await api.get("/images/" + id)).data
    }

    return {
        getImage
    }
}