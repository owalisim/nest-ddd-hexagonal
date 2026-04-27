import { Injectable, Logger } from '@nestjs/common';
import { OrderCreatedEvent } from '@domain/order/events/order-created.event';

@Injectable()
export class OrderCreatedHandler {
  private readonly logger = new Logger(OrderCreatedHandler.name);

  async handle(event: OrderCreatedEvent): Promise<void> {
    this.logger.log(`OrderCreated handled for order=${event.orderId}, customer=${event.customerId}`);
  }
}
