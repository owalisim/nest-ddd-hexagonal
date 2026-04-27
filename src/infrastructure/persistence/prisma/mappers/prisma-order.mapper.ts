import { Order as PrismaOrder, OrderItem as PrismaOrderItem } from '@prisma/client';
import { Order } from '@domain/order/entities/order.aggregate';
import { OrderItem } from '@domain/order/entities/order-item.entity';
import { Money } from '@domain/order/value-objects/money.vo';
import { OrderStatus } from '@domain/order/value-objects/order-status.vo';

export class PrismaOrderMapper {
  static toDomain(order: PrismaOrder & { items: PrismaOrderItem[] }): Order {
    return Order.rehydrate({
      id: order.id,
      customerId: order.customerId,
      status: order.status as OrderStatus,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      items: order.items.map((item) =>
        OrderItem.create({
          id: item.id,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: Money.from(Number(item.unitPrice)),
        }),
      ),
    });
  }
}
