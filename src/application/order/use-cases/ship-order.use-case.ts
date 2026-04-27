import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ORDER_REPOSITORY, type OrderRepositoryPort } from '@domain/order/repositories/order.repository.port';
import { ShipOrderCommand } from '../commands/ship-order.command';
import { OrderResponseMapper } from './order-response.mapper';
import type { OrderResponseDto } from '../dto/order-response.dto';

@Injectable()
export class ShipOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepositoryPort,
  ) {}

  async execute(command: ShipOrderCommand): Promise<OrderResponseDto> {
    const order = await this.orderRepository.findById(command.orderId);
    if (!order) {
      throw new NotFoundException(`Order ${command.orderId} was not found.`);
    }

    order.markAsShipped();
    await this.orderRepository.save(order);
    return OrderResponseMapper.toDto(order);
  }
}
