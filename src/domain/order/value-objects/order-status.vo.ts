export enum OrderStatus {
  CREATED = 'CREATED',
  PAID = 'PAID',
  SHIPPED = 'SHIPPED',
}

export class OrderStatusTransitions {
  private static readonly allowedTransitions: Readonly<Record<OrderStatus, readonly OrderStatus[]>> = {
    [OrderStatus.CREATED]: [OrderStatus.PAID],
    [OrderStatus.PAID]: [OrderStatus.SHIPPED],
    [OrderStatus.SHIPPED]: [],
  };

  static canTransition(from: OrderStatus, to: OrderStatus): boolean {
    return this.allowedTransitions[from].includes(to);
  }
}
