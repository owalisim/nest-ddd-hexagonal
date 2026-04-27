import { Module } from '@nestjs/common';
import { OrderController } from '@interfaces/http/order/order.controller';
import { CreateOrderUseCase } from '@application/order/use-cases/create-order.use-case';
import { AddOrderItemUseCase } from '@application/order/use-cases/add-order-item.use-case';
import { PayOrderUseCase } from '@application/order/use-cases/pay-order.use-case';
import { ShipOrderUseCase } from '@application/order/use-cases/ship-order.use-case';
import { GetOrderUseCase } from '@application/order/use-cases/get-order.use-case';
import { PrismaService } from '@infrastructure/persistence/prisma/prisma.service';
import { PrismaOrderRepository } from '@infrastructure/persistence/prisma/repositories/prisma-order.repository';
import { InMemoryEventBus } from '@infrastructure/events/in-memory-event-bus';
import { OrderCreatedHandler } from '@application/order/handlers/order-created.handler';
import { OrderPaidHandler } from '@application/order/handlers/order-paid.handler';
import { ConsoleNotificationAdapter } from '@infrastructure/notifications/console-notification.adapter';
import { DOMAIN_EVENT_BUS, NOTIFICATION_PORT, ORDER_REPOSITORY } from '@infrastructure/config/tokens';

@Module({
  controllers: [OrderController],
  providers: [
    PrismaService,
    CreateOrderUseCase,
    AddOrderItemUseCase,
    PayOrderUseCase,
    ShipOrderUseCase,
    GetOrderUseCase,
    OrderCreatedHandler,
    OrderPaidHandler,
    {
      provide: ORDER_REPOSITORY,
      useClass: PrismaOrderRepository,
    },
    {
      provide: DOMAIN_EVENT_BUS,
      useClass: InMemoryEventBus,
    },
    {
      provide: NOTIFICATION_PORT,
      useClass: ConsoleNotificationAdapter,
    },
  ],
})
export class AppModule {}
