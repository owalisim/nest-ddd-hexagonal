import { Injectable, Logger } from '@nestjs/common';
import { OrderPaidEvent } from '@domain/order/events/order-paid.event';
import { NotificationPort, NOTIFICATION_PORT } from '../ports/notification.port';
import { Inject } from '@nestjs/common';

@Injectable()
export class OrderPaidHandler {
  private readonly logger = new Logger(OrderPaidHandler.name);

  constructor(
    @Inject(NOTIFICATION_PORT)
    private readonly notificationPort: NotificationPort,
  ) {}

  async handle(event: OrderPaidEvent): Promise<void> {
    this.logger.log(`OrderPaid handled for order=${event.orderId}`);
    await this.notificationPort.send(`Order ${event.orderId} has been paid.`);
  }
}
