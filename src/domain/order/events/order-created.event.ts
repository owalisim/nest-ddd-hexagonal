import type { DomainEvent } from './domain-event';

export class OrderCreatedEvent implements DomainEvent {
  readonly eventName = 'order.created';
  readonly occurredOn = new Date();

  constructor(
    public readonly orderId: string,
    public readonly customerId: string,
  ) {}
}
