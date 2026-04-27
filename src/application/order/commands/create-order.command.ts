export class CreateOrderCommand {
  constructor(
    public readonly orderId: string,
    public readonly customerId: string,
  ) {}
}
