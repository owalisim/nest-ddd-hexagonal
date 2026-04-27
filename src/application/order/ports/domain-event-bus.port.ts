import type { DomainEvent } from '@domain/order/events/domain-event';

export const DOMAIN_EVENT_BUS = Symbol('DOMAIN_EVENT_BUS');

export interface DomainEventBusPort {
  publish(events: DomainEvent[]): Promise<void>;
}
