export interface Page<T> {
    data: T[]
    paging: Paging
}


export interface Paging{
  current_page: number;
  total_items: number;
  total_pages: number;
  items_per_page: number;
}
