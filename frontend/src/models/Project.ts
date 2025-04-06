
export default interface Project {
    id: number;
    title: string;
    content: string;
    currency: string;
    minAmount: number;
    maxAmount: number;
    titleImage: File | null;
    creatorId: number;
}