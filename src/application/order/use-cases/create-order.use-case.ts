import { Inject, Injectable } from '@nestjs/common';
import { CreateOrderCommand } from '../commands/create-order.command';
import { Order } from '@domain/order/entities/order.aggregate';
import { ORDER_REPOSITORY, type OrderRepositoryPort } from '@domain/order/repositories/order.repository.port';
import { DOMAIN_EVENT_BUS, type DomainEventBusPort } from '../ports/domain-event-bus.port';
import { OrderResponseMapper } from './order-response.mapper';
import type { OrderResponseDto } from '../dto/order-response.dto';

@Injectable()
export class CreateOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepositoryPort,
    @Inject(DOMAIN_EVENT_BUS)
    private readonly eventBus: DomainEventBusPort,
  ) {}

  async execute(command: CreateOrderCommand): Promise<OrderResponseDto> {
    const order = Order.create(command.orderId, command.customerId);
    await this.orderRepository.save(order);
    await this.eventBus.publish(order.pullEvents());
    return OrderResponseMapper.toDto(order);
  }
}
