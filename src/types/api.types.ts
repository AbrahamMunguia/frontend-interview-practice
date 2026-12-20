export interface IApiError {
  message: string;
}

export interface IItemResponse<TItem> {
  data: TItem;
}

export interface IPaginatedResponse<TItem> {
  data: TItem[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
