import type { DomainEvent } from '../events/domain-event';
import { OrderCreatedEvent } from '../events/order-created.event';
import { OrderPaidEvent } from '../events/order-paid.event';
import { OrderItem } from './order-item.entity';
import { Money } from '../value-objects/money.vo';
import { OrderStatus, OrderStatusTransitions } from '../value-objects/order-status.vo';

export interface OrderProps {
  id: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
}

export class Order {
  private readonly events: DomainEvent[] = [];

  private constructor(private props: OrderProps) {}

  static create(id: string, customerId: string): Order {
    if (!id.trim()) throw new Error('Order id is required.');
    if (!customerId.trim()) throw new Error('Customer id is required.');

    const now = new Date();
    const order = new Order({
      id,
      customerId,
      status: OrderStatus.CREATED,
      items: [],
      createdAt: now,
      updatedAt: now,
    });

    order.events.push(new OrderCreatedEvent(order.id, customerId));
    return order;
  }

  static rehydrate(props: OrderProps): Order {
    return new Order(props);
  }

  addItem(item: OrderItem): void {
    this.ensureMutable();
    this.props.items.push(item);
    this.touch();
  }

  markAsPaid(): void {
    this.transitionTo(OrderStatus.PAID);
    this.events.push(new OrderPaidEvent(this.id));
  }

  markAsShipped(): void {
    this.transitionTo(OrderStatus.SHIPPED);
  }

  pullEvents(): DomainEvent[] {
    const drained = [...this.events];
    this.events.length = 0;
    return drained;
  }

  private transitionTo(next: OrderStatus): void {
    if (!OrderStatusTransitions.canTransition(this.props.status, next)) {
      throw new Error(`Invalid status transition: ${this.props.status} -> ${next}`);
    }

    if (next === OrderStatus.PAID && this.props.items.length === 0) {
      throw new Error('Cannot pay an order with no items.');
    }

    this.props.status = next;
    this.touch();
  }

  private ensureMutable(): void {
    if (this.props.status !== OrderStatus.CREATED) {
      throw new Error('Items can only be changed while order is CREATED.');
    }
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }

  get id(): string {
    return this.props.id;
  }

  get customerId(): string {
    return this.props.customerId;
  }

  get status(): OrderStatus {
    return this.props.status;
  }

  get items(): readonly OrderItem[] {
    return this.props.items;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  get totalAmount(): Money {
    return this.props.items.reduce((sum, item) => sum.add(item.lineTotal), Money.from(0));
  }
}
