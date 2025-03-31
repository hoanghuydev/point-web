export default interface Page<T> {
  page: number;
  totalItems: number;
  totalPages: number;
  limit: number;
  data: T[];
}
