export interface OrderItemResponseDto {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface OrderResponseDto {
  id: string;
  customerId: string;
  status: string;
  totalAmount: number;
  items: OrderItemResponseDto[];
  createdAt: string;
  updatedAt: string;
}
