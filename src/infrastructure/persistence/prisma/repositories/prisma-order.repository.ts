import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { OrderRepositoryPort } from '@domain/order/repositories/order.repository.port';
import { Order } from '@domain/order/entities/order.aggregate';
import { PrismaOrderMapper } from '../mappers/prisma-order.mapper';

@Injectable()
export class PrismaOrderRepository implements OrderRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async save(order: Order): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      await tx.order.upsert({
        where: { id: order.id },
        create: {
          id: order.id,
          customerId: order.customerId,
          status: order.status,
          totalAmount: order.totalAmount.value(),
          createdAt: order.createdAt,
          updatedAt: order.updatedAt,
        },
        update: {
          customerId: order.customerId,
          status: order.status,
          totalAmount: order.totalAmount.value(),
          updatedAt: order.updatedAt,
        },
      });

      await tx.orderItem.deleteMany({ where: { orderId: order.id } });
      if (order.items.length > 0) {
        await tx.orderItem.createMany({
          data: order.items.map((item) => ({
            id: item.id,
            orderId: order.id,
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice.value(),
            lineTotal: item.lineTotal.value(),
          })),
        });
      }
    });
  }

  async findById(id: string): Promise<Order | null> {
    const row = await this.prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });

    return row ? PrismaOrderMapper.toDomain(row) : null;
  }
}
