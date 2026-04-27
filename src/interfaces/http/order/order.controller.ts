import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CreateOrderUseCase } from '@application/order/use-cases/create-order.use-case';
import { AddOrderItemUseCase } from '@application/order/use-cases/add-order-item.use-case';
import { PayOrderUseCase } from '@application/order/use-cases/pay-order.use-case';
import { ShipOrderUseCase } from '@application/order/use-cases/ship-order.use-case';
import { GetOrderUseCase } from '@application/order/use-cases/get-order.use-case';
import { CreateOrderCommand } from '@application/order/commands/create-order.command';
import { AddOrderItemCommand } from '@application/order/commands/add-order-item.command';
import { PayOrderCommand } from '@application/order/commands/pay-order.command';
import { ShipOrderCommand } from '@application/order/commands/ship-order.command';
import { GetOrderQuery } from '@application/order/queries/get-order.query';
import { AddOrderItemRequestDto, CreateOrderRequestDto } from './order.request.dto';

@Controller('orders')
export class OrderController {
  constructor(
    private readonly createOrderUseCase: CreateOrderUseCase,
    private readonly addOrderItemUseCase: AddOrderItemUseCase,
    private readonly payOrderUseCase: PayOrderUseCase,
    private readonly shipOrderUseCase: ShipOrderUseCase,
    private readonly getOrderUseCase: GetOrderUseCase,
  ) {}

  @Post()
  createOrder(@Body() body: CreateOrderRequestDto) {
    return this.createOrderUseCase.execute(new CreateOrderCommand(body.orderId, body.customerId));
  }

  @Post(':orderId/items')
  addItem(@Param('orderId') orderId: string, @Body() body: AddOrderItemRequestDto) {
    return this.addOrderItemUseCase.execute(
      new AddOrderItemCommand(orderId, body.itemId, body.productId, body.quantity, body.unitPrice),
    );
  }

  @Patch(':orderId/pay')
  pay(@Param('orderId') orderId: string) {
    return this.payOrderUseCase.execute(new PayOrderCommand(orderId));
  }

  @Patch(':orderId/ship')
  ship(@Param('orderId') orderId: string) {
    return this.shipOrderUseCase.execute(new ShipOrderCommand(orderId));
  }

  @Get(':orderId')
  getById(@Param('orderId') orderId: string) {
    return this.getOrderUseCase.execute(new GetOrderQuery(orderId));
  }
}
