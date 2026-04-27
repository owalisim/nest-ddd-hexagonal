import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ORDER_REPOSITORY, type OrderRepositoryPort } from '@domain/order/repositories/order.repository.port';
import { DOMAIN_EVENT_BUS, type DomainEventBusPort } from '../ports/domain-event-bus.port';
import { PayOrderCommand } from '../commands/pay-order.command';
import { OrderResponseMapper } from './order-response.mapper';
import type { OrderResponseDto } from '../dto/order-response.dto';

@Injectable()
export class PayOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepositoryPort,
    @Inject(DOMAIN_EVENT_BUS)
    private readonly eventBus: DomainEventBusPort,
  ) {}

  async execute(command: PayOrderCommand): Promise<OrderResponseDto> {
    const order = await this.orderRepository.findById(command.orderId);
    if (!order) {
      throw new NotFoundException(`Order ${command.orderId} was not found.`);
    }

    order.markAsPaid();
    await this.orderRepository.save(order);
    await this.eventBus.publish(order.pullEvents());
    return OrderResponseMapper.toDto(order);
  }
}
