import PageResponse from '@models/PageResponse.ts';

export default interface AbstractResponse<T> {
    err : number;
    mes :string;
    data : T;
    paging?: PageResponse
}