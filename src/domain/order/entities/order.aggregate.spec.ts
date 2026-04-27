import { Order } from './order.aggregate';
import { OrderItem } from './order-item.entity';
import { Money } from '../value-objects/money.vo';
import { OrderStatus } from '../value-objects/order-status.vo';

describe('Order aggregate', () => {
  it('creates order with OrderCreated event', () => {
    const order = Order.create('ord-1', 'cust-1');

    expect(order.status).toBe(OrderStatus.CREATED);
    expect(order.pullEvents()).toHaveLength(1);
  });

  it('does not allow payment when no items exist', () => {
    const order = Order.create('ord-2', 'cust-2');

    expect(() => order.markAsPaid()).toThrow('Cannot pay an order with no items.');
  });

  it('transitions CREATED -> PAID -> SHIPPED', () => {
    const order = Order.create('ord-3', 'cust-3');
    order.addItem(
      OrderItem.create({
        id: 'item-1',
        productId: 'prod-1',
        quantity: 2,
        unitPrice: Money.from(15),
      }),
    );

    order.markAsPaid();
    order.markAsShipped();

    expect(order.status).toBe(OrderStatus.SHIPPED);
    expect(order.totalAmount.value()).toBe(30);
  });
});
