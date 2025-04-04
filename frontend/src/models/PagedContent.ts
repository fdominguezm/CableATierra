export default interface PagedContent<T> {
    content: T[];
    currentPage: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
}