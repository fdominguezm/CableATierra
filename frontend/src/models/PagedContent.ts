export default interface PagedContent<T> {
    content: T[];
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
}