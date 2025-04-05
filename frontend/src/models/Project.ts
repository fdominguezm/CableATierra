
export default interface Project {
    id: number;
    title: string;
    content: string;
    currency: string;
    minAmount: number;
    maxAmount: number;
    titleImage: string | null;
    creatorId: number;
}