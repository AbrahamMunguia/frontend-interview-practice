export type TOrderStatus = 'pending' | 'shipped' | 'delivered';

export type TOrderFilter = TOrderStatus | 'all';

export interface IOrder {
  id: string;
  customer: string;
  status: TOrderStatus;
  total: number;
}

export interface IOrdersResponse {
  data: IOrder[];
  status: TOrderFilter;
}
