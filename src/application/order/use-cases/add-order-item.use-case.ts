import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { AddOrderItemCommand } from '../commands/add-order-item.command';
import { ORDER_REPOSITORY, type OrderRepositoryPort } from '@domain/order/repositories/order.repository.port';
import { OrderItem } from '@domain/order/entities/order-item.entity';
import { Money } from '@domain/order/value-objects/money.vo';
import { OrderResponseMapper } from './order-response.mapper';
import type { OrderResponseDto } from '../dto/order-response.dto';

@Injectable()
export class AddOrderItemUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepositoryPort,
  ) {}

  async execute(command: AddOrderItemCommand): Promise<OrderResponseDto> {
    const order = await this.orderRepository.findById(command.orderId);
    if (!order) {
      throw new NotFoundException(`Order ${command.orderId} was not found.`);
    }

    const item = OrderItem.create({
      id: command.itemId,
      productId: command.productId,
      quantity: command.quantity,
      unitPrice: Money.from(command.unitPrice),
    });

    order.addItem(item);
    await this.orderRepository.save(order);
    return OrderResponseMapper.toDto(order);
  }
}
