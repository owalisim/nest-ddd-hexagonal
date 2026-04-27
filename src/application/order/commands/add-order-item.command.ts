export class AddOrderItemCommand {
  constructor(
    public readonly orderId: string,
    public readonly itemId: string,
    public readonly productId: string,
    public readonly quantity: number,
    public readonly unitPrice: number,
  ) {}
}
