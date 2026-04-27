import { Money } from '../value-objects/money.vo';

export interface OrderItemProps {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: Money;
}

export class OrderItem {
  private constructor(private readonly props: OrderItemProps) {}

  static create(props: OrderItemProps): OrderItem {
    if (!props.id.trim()) {
      throw new Error('OrderItem id is required.');
    }

    if (!props.productId.trim()) {
      throw new Error('Product id is required.');
    }

    if (!Number.isInteger(props.quantity) || props.quantity <= 0) {
      throw new Error('Quantity must be a positive integer.');
    }

    return new OrderItem(props);
  }

  get id(): string {
    return this.props.id;
  }

  get productId(): string {
    return this.props.productId;
  }

  get quantity(): number {
    return this.props.quantity;
  }

  get unitPrice(): Money {
    return this.props.unitPrice;
  }

  get lineTotal(): Money {
    return this.props.unitPrice.multiply(this.props.quantity);
  }
}
