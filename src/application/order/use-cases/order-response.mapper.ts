import { Order } from '@domain/order/entities/order.aggregate';
import type { OrderResponseDto } from '../dto/order-response.dto';

export class OrderResponseMapper {
  static toDto(order: Order): OrderResponseDto {
    return {
      id: order.id,
      customerId: order.customerId,
      status: order.status,
      totalAmount: order.totalAmount.value(),
      items: order.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice.value(),
        lineTotal: item.lineTotal.value(),
      })),
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
    };
  }
}
