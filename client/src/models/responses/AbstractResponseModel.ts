
export default interface AbstractResponse<T> {
    err : number;
    mes :string;
    data : T;
}