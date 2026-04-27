import { IsNumber, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class CreateOrderRequestDto {
  @IsString()
  @MinLength(1)
  orderId!: string;

  @IsString()
  @MinLength(1)
  customerId!: string;
}

export class AddOrderItemRequestDto {
  @IsString()
  @MinLength(1)
  itemId!: string;

  @IsString()
  @MinLength(1)
  productId!: string;

  @IsNumber({ maxDecimalPlaces: 0 })
  @Min(1)
  quantity!: number;

  @IsNumber()
  @IsPositive()
  unitPrice!: number;
}
