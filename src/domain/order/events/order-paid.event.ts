import type { DomainEvent } from './domain-event';

export class OrderPaidEvent implements DomainEvent {
  readonly eventName = 'order.paid';
  readonly occurredOn = new Date();

  constructor(public readonly orderId: string) {}
}
