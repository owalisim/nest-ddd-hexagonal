import { Injectable } from '@nestjs/common';
import type { DomainEventBusPort } from '@application/order/ports/domain-event-bus.port';
import type { DomainEvent } from '@domain/order/events/domain-event';
import { OrderCreatedHandler } from '@application/order/handlers/order-created.handler';
import { OrderPaidHandler } from '@application/order/handlers/order-paid.handler';
import { OrderCreatedEvent } from '@domain/order/events/order-created.event';
import { OrderPaidEvent } from '@domain/order/events/order-paid.event';

@Injectable()
export class InMemoryEventBus implements DomainEventBusPort {
  constructor(
    private readonly orderCreatedHandler: OrderCreatedHandler,
    private readonly orderPaidHandler: OrderPaidHandler,
  ) {}

  async publish(events: DomainEvent[]): Promise<void> {
    for (const event of events) {
      if (event instanceof OrderCreatedEvent) {
        await this.orderCreatedHandler.handle(event);
      }

      if (event instanceof OrderPaidEvent) {
        await this.orderPaidHandler.handle(event);
      }
    }
  }
}
