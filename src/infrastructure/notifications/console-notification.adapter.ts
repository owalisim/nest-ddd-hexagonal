import { Injectable, Logger } from '@nestjs/common';
import { NotificationPort } from '@application/order/ports/notification.port';

@Injectable()
export class ConsoleNotificationAdapter implements NotificationPort {
  private readonly logger = new Logger(ConsoleNotificationAdapter.name);

  async send(message: string): Promise<void> {
    this.logger.log(`Simulated notification sent: ${message}`);
  }
}
