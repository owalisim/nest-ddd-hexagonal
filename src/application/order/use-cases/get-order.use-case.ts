import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ORDER_REPOSITORY, type OrderRepositoryPort } from '@domain/order/repositories/order.repository.port';
import { GetOrderQuery } from '../queries/get-order.query';
import type { OrderResponseDto } from '../dto/order-response.dto';
import { OrderResponseMapper } from './order-response.mapper';

@Injectable()
export class GetOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: OrderRepositoryPort,
  ) {}

  async execute(query: GetOrderQuery): Promise<OrderResponseDto> {
    const order = await this.orderRepository.findById(query.orderId);
    if (!order) {
      throw new NotFoundException(`Order ${query.orderId} was not found.`);
    }

    return OrderResponseMapper.toDto(order);
  }
}
